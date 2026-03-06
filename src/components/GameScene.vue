<template>
  <div ref="shellRef" class="scene-shell">
    <div ref="mountRef" class="scene-canvas"></div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";

const props = defineProps({
  game: {
    type: Object,
    required: true,
  },
  state: {
    type: Object,
    required: false,
    default: null,
  },
});

const mountRef = ref(null);
const shellRef = ref(null);

const CELL_W = 1.12;
const CELL_H = 1.12;
const CELL_D = 1.04;
const BOARD_OFFSET_Y = -10;

let renderer;
let scene;
let camera;
let boardGroup;
let cellRoot;
let activeGroup;
let ghostGroup;
let dustPoints;
let frameId = 0;
let resizeObserver;
let lastTime = 0;
const HAS_VIRTUAL_TIME = typeof window.__drainVirtualTimePending === "function";
const cellMap = new Map();
const activeLerp = new THREE.Vector3(0, 0, 0);

function boardToWorld(row, col) {
  return new THREE.Vector3((col - 4.5) * 1.08, BOARD_OFFSET_Y + (19.5 - row) * 1.03, 0);
}

function createBoxMaterial(kind) {
  const palette = {
    solid: { color: 0xd0a46b, emissive: 0x26160d, roughness: 0.84, metalness: 0.06 },
    packed: { color: 0xbc9160, emissive: 0x1d120b, roughness: 0.92, metalness: 0.04 },
    eroding: { color: 0xe18d54, emissive: 0x8b3a14, roughness: 0.55, metalness: 0.03 },
    consumed: { color: 0x8fe4d7, emissive: 0x349f90, roughness: 0.28, metalness: 0.18 },
    active: { color: 0xf3ddb4, emissive: 0x3b7f78, roughness: 0.52, metalness: 0.08 },
    ghost: { color: 0x7ce7d2, emissive: 0x103634, roughness: 0.4, metalness: 0.08 },
  };
  const item = palette[kind] || palette.solid;
  return new THREE.MeshStandardMaterial({
    color: item.color,
    emissive: item.emissive,
    roughness: item.roughness,
    metalness: item.metalness,
    transparent: kind === "ghost",
    opacity: kind === "ghost" ? 0.18 : 1,
  });
}

function createSandCluster() {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: 0xf0c97f,
    roughness: 1,
    metalness: 0,
  });
  const geo = new THREE.BoxGeometry(0.36, 0.36, 0.36);
  const offsets = [
    [-0.18, -0.2, -0.14],
    [0.16, -0.08, 0.12],
    [-0.08, 0.12, 0.06],
    [0.18, 0.18, -0.08],
  ];
  offsets.forEach(([x, y, z]) => {
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  });
  return group;
}

function createCellObject(kind) {
  let object;
  if (kind === "sand") {
    object = createSandCluster();
  } else {
    const height = kind === "packed" ? 0.72 : CELL_H;
    const geo = new THREE.BoxGeometry(CELL_W, height, CELL_D);
    const mesh = new THREE.Mesh(geo, createBoxMaterial(kind));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    object = mesh;
  }
  object.userData.kind = kind;
  object.userData.target = new THREE.Vector3();
  object.userData.phase = Math.random() * Math.PI * 2;
  return object;
}

function rebuildCellObject(row, col, kind) {
  const key = `${row}:${col}`;
  const existing = cellMap.get(key);
  if (existing) {
    cellRoot.remove(existing);
  }
  const object = createCellObject(kind);
  object.position.copy(boardToWorld(row, col));
  object.userData.target.copy(boardToWorld(row, col));
  cellMap.set(key, object);
  cellRoot.add(object);
}

function syncBoard(rawState) {
  const seen = new Set();
  for (let row = 0; row < rawState.board.length; row += 1) {
    for (let col = 0; col < rawState.board[row].length; col += 1) {
      const kind = rawState.board[row][col];
      if (!kind) continue;
      const key = `${row}:${col}`;
      seen.add(key);
      const target = boardToWorld(row, col);
      const existing = cellMap.get(key);
      if (!existing || existing.userData.kind !== kind) {
        rebuildCellObject(row, col, kind);
      } else {
        existing.userData.target.copy(target);
      }
    }
  }

  Array.from(cellMap.entries()).forEach(([key, object]) => {
    if (seen.has(key)) return;
    cellRoot.remove(object);
    cellMap.delete(key);
  });
}

function rebuildPieceGroup(group, piece, ghostY, kind) {
  group.clear();
  if (!piece) return;
  const materialKind = kind === "ghost" ? "ghost" : "active";
  const baseGeo = new THREE.BoxGeometry(CELL_W, CELL_H, CELL_D);
  const lineGeo = new THREE.EdgesGeometry(baseGeo);
  piece.matrix.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (!value) return;
      const mesh = new THREE.Mesh(baseGeo, createBoxMaterial(materialKind));
      mesh.position.set(colIndex * 1.08, -rowIndex * 1.03, 0);
      mesh.castShadow = kind !== "ghost";
      mesh.receiveShadow = true;
      group.add(mesh);
      if (kind === "active") {
        const lines = new THREE.LineSegments(
          lineGeo,
          new THREE.LineBasicMaterial({ color: 0x9de9db, transparent: true, opacity: 0.35 }),
        );
        lines.position.copy(mesh.position);
        group.add(lines);
      }
    });
  });

  const targetY = ghostY ?? piece.y;
  const base = boardToWorld(targetY, piece.x);
  group.userData.target = base;
}

function buildEnvironment() {
  boardGroup = new THREE.Group();
  cellRoot = new THREE.Group();
  activeGroup = new THREE.Group();
  ghostGroup = new THREE.Group();

  const pitBack = new THREE.Mesh(
    new THREE.BoxGeometry(12.6, 22.2, 1.4),
    new THREE.MeshStandardMaterial({ color: 0x714628, emissive: 0x1a0e08, roughness: 0.92, metalness: 0.02 }),
  );
  pitBack.position.set(0, 0, -1.55);
  pitBack.receiveShadow = true;
  boardGroup.add(pitBack);

  const innerGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(10.9, 21),
    new THREE.MeshBasicMaterial({ color: 0xe7bb78, transparent: true, opacity: 0.18 }),
  );
  innerGlow.position.set(0, 0, -0.74);
  boardGroup.add(innerGlow);

  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x432519, roughness: 0.86, metalness: 0.05 });
  const framePieces = [
    { size: [13.8, 0.9, 1.6], pos: [0, 11.7, -0.2] },
    { size: [13.8, 0.9, 1.6], pos: [0, -11.7, -0.2] },
    { size: [0.9, 23.4, 1.6], pos: [-6.95, 0, -0.2] },
    { size: [0.9, 23.4, 1.6], pos: [6.95, 0, -0.2] },
  ];
  framePieces.forEach((part) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...part.size), frameMaterial);
    mesh.position.set(...part.pos);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    boardGroup.add(mesh);
  });

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(20, 48),
    new THREE.MeshStandardMaterial({ color: 0x613922, roughness: 0.96, metalness: 0 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -12.9, 4);
  floor.receiveShadow = true;
  scene.add(floor);

  const pillarGeo = new THREE.CylinderGeometry(0.55, 0.78, 18, 8);
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x55301d, roughness: 0.92, metalness: 0.05 });
  [-10, -7.8, 7.8, 10].forEach((x) => {
    const pillar = new THREE.Mesh(pillarGeo, pillarMat);
    pillar.position.set(x, -2.5, -6.2);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    scene.add(pillar);
  });

  const runeGeo = new THREE.BoxGeometry(0.16, 0.7, 0.08);
  const runeMat = new THREE.MeshBasicMaterial({ color: 0x73ead8, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 6; i += 1) {
    const rune = new THREE.Mesh(runeGeo, runeMat);
    rune.position.set(-5.8 + i * 2.25, 11.3, 0.58);
    boardGroup.add(rune);
  }

  const dustCount = 120;
  const dustGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 1] = (Math.random() - 0.1) * 22;
    positions[i * 3 + 2] = Math.random() * 10 - 4;
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  dustPoints = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ color: 0xe9c78b, size: 0.09, transparent: true, opacity: 0.42 }),
  );
  scene.add(dustPoints);

  boardGroup.add(cellRoot);
  boardGroup.add(ghostGroup);
  boardGroup.add(activeGroup);
  scene.add(boardGroup);
}

function resize() {
  if (!renderer || !mountRef.value) return;
  const width = mountRef.value.clientWidth;
  const height = mountRef.value.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function animate(time) {
  if (!lastTime) {
    lastTime = time;
  }
  const delta = Math.min(40, time - lastTime || 16);
  lastTime = time;

  if (!HAS_VIRTUAL_TIME) {
    props.game.advanceTime(delta);
  }

  const rawState = props.game.getRawState();
  syncBoard(rawState);
  rebuildPieceGroup(activeGroup, rawState.activePiece, rawState.activePiece?.y, "active");
  rebuildPieceGroup(ghostGroup, rawState.activePiece, rawState.ghostY, "ghost");

  const activeTarget = activeGroup.userData.target || new THREE.Vector3();
  activeLerp.lerp(activeTarget, 0.24);
  activeGroup.position.copy(activeLerp);
  ghostGroup.position.copy(ghostGroup.userData.target || new THREE.Vector3());

  cellMap.forEach((object) => {
    object.position.lerp(object.userData.target, 0.28);
    if (object.userData.kind === "eroding") {
      object.rotation.z = Math.sin(time * 0.005 + object.userData.phase) * 0.05;
      object.position.x += Math.sin(time * 0.015 + object.userData.phase) * 0.006;
    } else if (object.userData.kind === "sand") {
      object.rotation.y += 0.01;
      object.position.z = 0.04 + Math.sin(time * 0.004 + object.userData.phase) * 0.05;
    } else if (object.userData.kind === "packed") {
      object.scale.y = 0.96 + Math.sin(time * 0.0015 + object.userData.phase) * 0.01;
    }
  });

  if (rawState.consume) {
    boardGroup.position.y = Math.sin(time * 0.025) * 0.06;
  } else {
    boardGroup.position.y *= 0.9;
  }

  dustPoints.rotation.y += 0.0008;
  dustPoints.position.x = Math.sin(time * 0.00035) * 0.8;

  renderer.render(scene, camera);
  frameId = requestAnimationFrame(animate);
}

function toggleFullscreen() {
  const target = shellRef.value;
  if (!target) return;
  if (!document.fullscreenElement) {
    target.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

function onKeyDown(event) {
  const key = event.key.toLowerCase();
  const isGameKey = [
    "arrowleft",
    "arrowright",
    "arrowdown",
    "arrowup",
    "a",
    "d",
    "s",
    "w",
    "q",
    " ",
    "shift",
    "c",
    "b",
    "p",
    "escape",
    "enter",
    "f",
  ].includes(key);

  if (isGameKey || event.code === "Space") {
    event.preventDefault();
  }

  if (key === "f") {
    toggleFullscreen();
    return;
  }

  props.game.handleKeyDown(event);
}

function onKeyUp(event) {
  props.game.handleKeyUp(event);
}

onMounted(() => {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x21120c);
  scene.fog = new THREE.Fog(0x1d100b, 18, 42);

  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  camera.position.set(6.5, 2.5, 38);
  camera.lookAt(0, -1.5, 0);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  mountRef.value.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight(0xd7bc91, 0x2a160d, 1.9);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xf6d8af, 2.4);
  sun.position.set(9, 20, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -18;
  sun.shadow.camera.right = 18;
  sun.shadow.camera.top = 18;
  sun.shadow.camera.bottom = -18;
  scene.add(sun);

  const rim = new THREE.PointLight(0x73ead8, 1.4, 38, 2);
  rim.position.set(-4.5, 5, 8.5);
  scene.add(rim);

  const ember = new THREE.PointLight(0xf1b369, 1.2, 34, 2);
  ember.position.set(0, -5.5, 10);
  scene.add(ember);

  buildEnvironment();
  boardGroup.scale.set(1.18, 1.18, 1.18);
  resize();
  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(mountRef.value);
  window.addEventListener("keydown", onKeyDown, { passive: false });
  window.addEventListener("keyup", onKeyUp);
  frameId = requestAnimationFrame(animate);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId);
  resizeObserver?.disconnect();
  window.removeEventListener("keydown", onKeyDown);
  window.removeEventListener("keyup", onKeyUp);
  renderer?.dispose();
  if (renderer?.domElement && mountRef.value?.contains(renderer.domElement)) {
    mountRef.value.removeChild(renderer.domElement);
  }
});
</script>
