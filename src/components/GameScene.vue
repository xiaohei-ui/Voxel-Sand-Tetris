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
let consumeFlashTimer = 0;
const HAS_VIRTUAL_TIME = typeof window.__drainVirtualTimePending === "function";
const cellMap = new Map();
const activeLerp = new THREE.Vector3(0, 0, 0);
let prevConsumeCount = 0;

// Dune Premium mineral colors map (Further brightened for clarity)
const PIECE_COLOR_MAP = {
  I: { color: 0xfffbf2, emissive: 0x6b6056 }, // Pure bright alabaster
  O: { color: 0x938883, emissive: 0x3d3530 }, // Lighter basalt
  T: { color: 0xf59d7d, emissive: 0x7a3a1f }, // Brightened terracotta
  S: { color: 0xa8cfae, emissive: 0x435e4a }, // Bright vibrant jade
  Z: { color: 0xffca94, emissive: 0x825d37 }, // Glowing sandstone 
  L: { color: 0xffb76e, emissive: 0x714820 }, // Luminous amber
  J: { color: 0xa1b2cb, emissive: 0x414f63 }, // Brighter slate
  default: { color: 0xffcf99, emissive: 0x563a1c },
};

function boardToWorld(row, col) {
  return new THREE.Vector3((col - 4.5) * 1.08, BOARD_OFFSET_Y + (19.5 - row) * 1.03, 0);
}

function resolveColor(kind, pieceType) {
  if (kind === "consumed" || kind === "ghost" || kind === "active") {
    const palette = {
      consumed: { color: 0xa8f2e7, emissive: 0x56e0ce }, // Bright cyan-gold flare
      active: { color: 0xffebcd, emissive: 0x54aca2 },
      ghost: { color: 0xaef5e9, emissive: 0x247a71 },    // Brighter ghost
    };
    return palette[kind];
  }
  if (kind === "sand") return { color: 0xf0c97f, emissive: 0x4a3418 };

  const pc = PIECE_COLOR_MAP[pieceType] || PIECE_COLOR_MAP.default;

  if (kind === "eroding") {
    return { color: pc.color, emissive: new THREE.Color(pc.color).multiplyScalar(0.4).getHex() };
  }
  if (kind === "packed") {
    return { color: new THREE.Color(pc.color).multiplyScalar(0.85).getHex(), emissive: pc.emissive };
  }
  return { color: pc.color, emissive: pc.emissive };
}

function createBoxMaterial(kind, pieceType) {
  const settings = {
    solid: { roughness: 0.75, metalness: 0.25 }, // Slightly shinier
    packed: { roughness: 0.85, metalness: 0.15 },
    eroding: { roughness: 0.65, metalness: 0.1 },
    consumed: { roughness: 0.15, metalness: 0.4 }, // Very shiny when consumed
    active: { roughness: 0.4, metalness: 0.2 },
    ghost: { roughness: 0.3, metalness: 0.2 },
  };
  const item = settings[kind] || settings.solid;
  const { color, emissive } = resolveColor(kind, pieceType);

  return new THREE.MeshStandardMaterial({
    color: color,
    emissive: emissive,
    roughness: item.roughness,
    metalness: item.metalness,
    transparent: kind === "ghost" || kind === "consumed", // Consumed blocks can be transparent
    opacity: kind === "ghost" ? 0.35 : 1, // Increased ghost opacity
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

function createCellObject(kind, pieceType) {
  let object;
  if (kind === "sand") {
    object = createSandCluster();
  } else {
    const height = kind === "packed" ? 0.72 : CELL_H;
    const geo = new THREE.BoxGeometry(CELL_W, height, CELL_D);
    const mesh = new THREE.Mesh(geo, createBoxMaterial(kind, pieceType));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    object = mesh;
  }
  object.userData.kind = kind;
  object.userData.pieceType = pieceType;
  object.userData.target = new THREE.Vector3();
  object.userData.phase = Math.random() * Math.PI * 2;
  return object;
}

function rebuildCellObject(row, col, kind, pieceType) {
  const key = `${row}:${col}`;
  const existing = cellMap.get(key);
  if (existing) {
    cellRoot.remove(existing);
  }
  const object = createCellObject(kind, pieceType);
  object.position.copy(boardToWorld(row, col));
  object.userData.target.copy(boardToWorld(row, col));
  cellMap.set(key, object);
  cellRoot.add(object);
}

function syncBoard(rawState) {
  const seen = new Set();
  const boardColor = rawState.boardColor || [];
  for (let row = 0; row < rawState.board.length; row += 1) {
    for (let col = 0; col < rawState.board[row].length; col += 1) {
      const kind = rawState.board[row][col];
      if (!kind || kind === "empty") continue;
      const pieceType = (boardColor[row] && boardColor[row][col]) || null;
      const key = `${row}:${col}`;
      seen.add(key);
      const target = boardToWorld(row, col);
      const existing = cellMap.get(key);
      if (!existing || existing.userData.kind !== kind || existing.userData.pieceType !== pieceType) {
        rebuildCellObject(row, col, kind, pieceType);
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
  const pieceType = piece.type || null;
  piece.matrix.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (!value) return;
      // We pass the type to active blocks if we want to differentiate
      const mesh = new THREE.Mesh(baseGeo, createBoxMaterial(materialKind, kind === "ghost" ? null : pieceType));
      mesh.position.set(colIndex * 1.08, -rowIndex * 1.03, 0);
      mesh.castShadow = kind !== "ghost";
      mesh.receiveShadow = true;
      group.add(mesh);
      if (kind === "active" || kind === "ghost") {
        const edgeColor = kind === "ghost" ? 0xccfff6 : 0x9de9db;
        const edgeOpacity = kind === "ghost" ? 0.6 : 0.4;
        const lines = new THREE.LineSegments(
          lineGeo,
          new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: edgeOpacity }),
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

  // Consume flash effect (exposure blink)
  if (rawState.consumeCount > prevConsumeCount) {
    consumeFlashTimer = 300;
    prevConsumeCount = rawState.consumeCount;
  }
  if (consumeFlashTimer > 0) {
    consumeFlashTimer -= delta;
    renderer.toneMappingExposure = 1.35 + (consumeFlashTimer / 300) * 0.8;
  } else {
    renderer.toneMappingExposure = 1.35;
  }

  const activeTarget = activeGroup.userData.target || new THREE.Vector3();
  activeLerp.lerp(activeTarget, 0.24);
  activeGroup.position.copy(activeLerp);
  ghostGroup.position.copy(ghostGroup.userData.target || new THREE.Vector3());

  cellMap.forEach((object) => {
    object.position.lerp(object.userData.target, 0.28);
    // Reset scale in case it was shrunk by consume
    if (object.userData.kind !== "consumed" && object.userData.kind !== "packed") {
      object.scale.set(1, 1, 1);
    }

    if (object.userData.kind === "eroding") {
      object.rotation.z = Math.sin(time * 0.005 + object.userData.phase) * 0.05;
      object.position.x += Math.sin(time * 0.015 + object.userData.phase) * 0.006;
    } else if (object.userData.kind === "sand") {
      object.rotation.y += 0.01;
      object.position.z = 0.04 + Math.sin(time * 0.004 + object.userData.phase) * 0.05;
    } else if (object.userData.kind === "packed") {
      object.scale.y = 0.96 + Math.sin(time * 0.0015 + object.userData.phase) * 0.01;
    } else if (object.userData.kind === "consumed") {
      // Shrink and intense blink effect for consumed blocks
      const shrinkFactor = Math.max(0.1, 1 - (300 - consumeFlashTimer) / 300);
      object.scale.set(shrinkFactor, shrinkFactor, shrinkFactor);
      object.rotation.y += 0.08;
      object.rotation.x += 0.08;
    }
  });

  if (rawState.consume) {
    // subtle board shake instead of wavy bounce
    boardGroup.position.y = (Math.random() - 0.5) * 0.08;
    boardGroup.position.x = (Math.random() - 0.5) * 0.04;
  } else {
    // settle back to stable
    boardGroup.position.y *= 0.8;
    boardGroup.position.x *= 0.8;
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
  scene.background = new THREE.Color(0x181210); // Slightly warmer dark
  scene.fog = new THREE.Fog(0x181210, 16, 45);

  camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  // Center camera on X axis completely to remove tilt look
  camera.position.set(0, 1.5, 38);
  camera.lookAt(0, -2, 0);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.6; // Further increased overall brightness
  renderer.shadowMap.type = THREE.PCFShadowMap;
  mountRef.value.appendChild(renderer.domElement);

  // Brighter Sky/ambient light
  const hemi = new THREE.HemisphereLight(0x5c72a1, 0x3d2b1f, 3.2);
  scene.add(hemi);

  // Cinematic Dune lighting: intense directional warm light casting long shadows
  const sun = new THREE.DirectionalLight(0xfff2e3, 5.0);
  sun.position.set(10, 18, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -18;
  sun.shadow.camera.right = 18;
  sun.shadow.camera.top = 18;
  sun.shadow.camera.bottom = -18;
  scene.add(sun);

  // Subtle rim lights
  const rim = new THREE.PointLight(0xa5d3e2, 1.6, 40, 2);
  rim.position.set(-6, 8, -6);
  scene.add(rim);

  const ember = new THREE.PointLight(0xffc266, 2.0, 30, 2);
  ember.position.set(0, -6, 14);
  scene.add(ember);

  buildEnvironment();
  // Center board horizontally since camera is centered
  boardGroup.scale.set(1.18, 1.18, 1.18);
  boardGroup.position.set(0, 0, 0); // explicitly ensure no offset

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
