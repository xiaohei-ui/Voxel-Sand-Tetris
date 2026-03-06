const canvas = document.getElementById("play-well");
const ctx = canvas.getContext("2d");
const HAS_VIRTUAL_TIME = typeof window.__drainVirtualTimePending === "function";

const BOARD_COLS = 10;
const BOARD_ROWS = 20;
const CELL_SIZE = 48;
const CELL_STEP_Y = 33;
const BOARD_X = 155;
const BOARD_Y = 128;
const CELL_SKEW = 12;
const FALL_INTERVAL_MS = 900;
const SOFT_DROP_INTERVAL_MS = 75;
const LOCK_DELAY_MS = 550;
const CONSUME_DELAY_MS = 420;
const CHAIN_WINDOW_MS = 1200;
const HORIZONTAL_REPEAT_MS = 110;
const EROSION_DELAY_MS = 700;
const EROSION_SCAN_INTERVAL_MS = 140;
const SAND_STEP_INTERVAL_MS = 90;
const SAND_REST_STEPS = 2;
const HERO_SCORE = 12480;

const PIECES = {
  I: {
    matrix: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "长碑适合压平高层沙脊。",
  },
  O: {
    matrix: [
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "方碑稳定，适合补齐祭坛缺角。",
  },
  T: {
    matrix: [
      [1, 1, 1, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "T 形祭砖适合做二次塌陷。",
  },
  L: {
    matrix: [
      [0, 0, 1, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "L 形石砖适合封死陡坡。",
  },
  J: {
    matrix: [
      [1, 0, 0, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "J 形石砖擅长锁住右侧斜坡。",
  },
  S: {
    matrix: [
      [0, 1, 1, 0],
      [1, 1, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "蛇形裂砖适合修补碎裂层。",
  },
  Z: {
    matrix: [
      [1, 1, 0, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    note: "Z 形断层风险更高，但能制造机关口。",
  },
};

const HERO_BOARD_SEED = [
  [12, 1, "solid"],
  [12, 2, "solid"],
  [13, 2, "solid"],
  [14, 2, "solid"],
  [14, 3, "solid"],
  [15, 3, "sand"],
  [15, 4, "sand"],
  [16, 4, "packed"],
  [16, 5, "packed"],
  [17, 2, "packed"],
  [17, 3, "packed"],
  [17, 4, "solid"],
  [17, 5, "solid"],
  [17, 6, "eroding"],
  [18, 0, "packed"],
  [18, 1, "packed"],
  [18, 2, "solid"],
  [18, 3, "solid"],
  [18, 4, "solid"],
  [18, 5, "packed"],
  [18, 6, "packed"],
  [18, 7, "solid"],
  [18, 8, "solid"],
  [19, 0, "solid"],
  [19, 1, "solid"],
  [19, 2, "solid"],
  [19, 3, "sand"],
  [19, 4, "sand"],
  [19, 5, "solid"],
  [19, 6, "solid"],
  [19, 7, "solid"],
  [19, 8, "packed"],
  [19, 9, "solid"],
];

const DEFAULT_EVENTS = [
  "底层密度达到 91%，吞沙机关正在预热。",
  "右侧立柱漏沙，石尘遮蔽前缘视野。",
  "下一块适合封住西南角空洞。",
  "西壁符文点亮，结构压强正在上升。",
  "中层裂砖已转换为流沙体素。",
  "吞沙后连锁窗口剩余 1.2 秒。",
];

const elements = {
  sessionState: document.getElementById("session-state"),
  ruinLevel: document.getElementById("ruin-level"),
  score: document.getElementById("score-value"),
  chain: document.getElementById("chain-value"),
  pressure: document.getElementById("pressure-value"),
  pressureFill: document.getElementById("pressure-fill"),
  stability: document.getElementById("stability-value"),
  goal: document.getElementById("goal-progress"),
  goalHeadline: document.getElementById("goal-headline"),
  log: document.getElementById("event-log"),
  next: document.getElementById("next-piece"),
  nextNote: document.getElementById("next-piece-note"),
  hold: document.getElementById("hold-piece"),
  holdNote: document.getElementById("hold-piece-note"),
  startButton: document.getElementById("start-btn"),
  wellStatus: document.getElementById("well-status"),
  wellNote: document.getElementById("well-note"),
};

const input = {
  left: false,
  right: false,
  softDrop: false,
  leftRepeat: 0,
  rightRepeat: 0,
};

const state = {
  mode: "hero",
  title: "砂冢方阵",
  ruinLevel: 3,
  score: HERO_SCORE,
  chain: 3,
  chainTimer: 0,
  pressure: 72,
  stability: "strained",
  stabilityLabel: "受压",
  goalProgress: 3,
  goalTotal: 5,
  consumeCount: 3,
  board: createHeroBoard(),
  erosionTimers: createValueGrid(0),
  sandRest: createValueGrid(0),
  activePiece: createPiece("T", 4, 1),
  holdType: "T",
  nextQueue: ["J", "L", "O"],
  canHold: true,
  ghostY: 10,
  fallTimer: 0,
  fallInterval: FALL_INTERVAL_MS,
  lockTimer: 0,
  consume: null,
  waitingForSpawn: false,
  erosionScanTimer: 0,
  sandStepTimer: 0,
  rngSeed: 123456789,
  eventLog: [...DEFAULT_EVENTS],
  dustPhase: 0,
  runePulse: 0,
  pressurePhase: 0,
  lastTimestamp: 0,
  lastConsumeRows: 0,
  pieceCount: 0,
};

function createEmptyBoard() {
  return Array.from({ length: BOARD_ROWS }, () => Array.from({ length: BOARD_COLS }, () => null));
}

function createValueGrid(value = 0) {
  return Array.from({ length: BOARD_ROWS }, () => Array.from({ length: BOARD_COLS }, () => value));
}

function createHeroBoard() {
  const board = createEmptyBoard();
  HERO_BOARD_SEED.forEach(([row, col, kind]) => {
    board[row][col] = kind;
  });
  return board;
}

function cloneMatrix(matrix) {
  return matrix.map((row) => [...row]);
}

function createPiece(type, x = 3, y = 0) {
  return {
    type,
    matrix: cloneMatrix(PIECES[type].matrix),
    x,
    y,
  };
}

function random() {
  state.rngSeed = (1664525 * state.rngSeed + 1013904223) >>> 0;
  return state.rngSeed / 4294967296;
}

function buildBag() {
  const bag = Object.keys(PIECES);
  for (let i = bag.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

function ensureQueue() {
  while (state.nextQueue.length < 5) {
    state.nextQueue.push(...buildBag());
  }
}

function pushEvent(message) {
  state.eventLog.unshift(message);
  state.eventLog = state.eventLog.slice(0, 6);
}

function createEmptyRow(value = null) {
  return Array.from({ length: BOARD_COLS }, () => value);
}

function shiftGridAfterRowRemoval(grid, rowSet, filler) {
  const nextGrid = grid.filter((_, rowIndex) => !rowSet.has(rowIndex)).map((row) => [...row]);
  while (nextGrid.length < BOARD_ROWS) {
    nextGrid.unshift(createEmptyRow(filler));
  }
  return nextGrid;
}

function countBoardKinds() {
  const counts = { solid: 0, eroding: 0, sand: 0, packed: 0, consumed: 0 };
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      const kind = state.board[row][col];
      if (kind && Object.prototype.hasOwnProperty.call(counts, kind)) {
        counts[kind] += 1;
      }
    }
  }
  return counts;
}

function hasBoardDynamics() {
  const counts = countBoardKinds();
  return counts.eroding > 0 || counts.sand > 0;
}

function isCellEmpty(row, col) {
  return row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS && !state.board[row][col];
}

function spawnNextPiece(forcedType = null) {
  ensureQueue();
  const nextType = forcedType || state.nextQueue.shift();
  state.activePiece = createPiece(nextType, 3, 0);
  state.lockTimer = 0;
  state.fallTimer = 0;
  state.waitingForSpawn = false;
  state.canHold = true;
  updateGhost();

  if (collides(state.activePiece.matrix, state.activePiece.x, state.activePiece.y)) {
    endGame();
  }
}

function resetGame() {
  state.mode = "running";
  state.score = 0;
  state.chain = 0;
  state.chainTimer = 0;
  state.consumeCount = 0;
  state.goalProgress = 0;
  state.board = createEmptyBoard();
  state.erosionTimers = createValueGrid(0);
  state.sandRest = createValueGrid(0);
  state.holdType = null;
  state.nextQueue = [];
  state.canHold = true;
  state.consume = null;
  state.waitingForSpawn = false;
  state.erosionScanTimer = 0;
  state.sandStepTimer = 0;
  state.fallInterval = FALL_INTERVAL_MS;
  state.lockTimer = 0;
  state.fallTimer = 0;
  state.pressure = 18;
  state.stability = "safe";
  state.stabilityLabel = "稳固";
  state.lastConsumeRows = 0;
  state.pieceCount = 0;
  state.lastTimestamp = 0;
  state.eventLog = [
    "试炼启动，祭坛沙井已重新张开。",
    "初始压强稳定，先建立底层支撑。",
    "观察下一块，避免在中心留下深洞。",
  ];
  input.left = false;
  input.right = false;
  input.softDrop = false;
  input.leftRepeat = 0;
  input.rightRepeat = 0;
  ensureQueue();
  spawnNextPiece();
  updateDerivedTelemetry();
  updateText();
}

function startTrial() {
  resetGame();
  document.getElementById("game-frame").scrollIntoView({ behavior: "smooth", block: "start" });
}

function endGame() {
  state.mode = "gameover";
  state.activePiece = null;
  pushEvent("井口被黄沙封死，试炼终止。按开始试炼可重新进入祭坛。");
  updateDerivedTelemetry();
}

function togglePause() {
  if (state.mode === "running") {
    state.mode = "paused";
    pushEvent("祭坛机关暂时停转。再次按 P 或 Esc 恢复试炼。");
  } else if (state.mode === "paused") {
    state.mode = "running";
    pushEvent("机关重新运转，流沙再次下泄。");
  }
  updateText();
}

function collides(matrix, targetX, targetY) {
  for (let row = 0; row < matrix.length; row += 1) {
    for (let col = 0; col < matrix[row].length; col += 1) {
      if (!matrix[row][col]) continue;
      const boardX = targetX + col;
      const boardY = targetY + row;
      if (boardX < 0 || boardX >= BOARD_COLS || boardY >= BOARD_ROWS) {
        return true;
      }
      if (boardY >= 0 && state.board[boardY][boardX]) {
        return true;
      }
    }
  }
  return false;
}

function rotateMatrix(matrix, direction) {
  const size = matrix.length;
  const result = Array.from({ length: size }, () => Array.from({ length: size }, () => 0));
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (direction > 0) {
        result[col][size - 1 - row] = matrix[row][col];
      } else {
        result[size - 1 - col][row] = matrix[row][col];
      }
    }
  }
  return result;
}

function updateGhost() {
  if (!state.activePiece) {
    state.ghostY = 0;
    return;
  }

  let ghostY = state.activePiece.y;
  while (!collides(state.activePiece.matrix, state.activePiece.x, ghostY + 1)) {
    ghostY += 1;
  }
  state.ghostY = ghostY;
}

function tryMove(dx, dy) {
  if (!state.activePiece) return false;
  const targetX = state.activePiece.x + dx;
  const targetY = state.activePiece.y + dy;
  if (collides(state.activePiece.matrix, targetX, targetY)) {
    return false;
  }
  state.activePiece.x = targetX;
  state.activePiece.y = targetY;
  state.lockTimer = 0;
  updateGhost();
  return true;
}

function stepDown(isSoftDrop = false) {
  if (!state.activePiece) return false;
  if (tryMove(0, 1)) {
    if (isSoftDrop) {
      state.score += 1;
    }
    return true;
  }
  return false;
}

function tryRotate(direction) {
  if (!state.activePiece) return false;
  const rotated = rotateMatrix(state.activePiece.matrix, direction);
  const kicks = [0, -1, 1, -2, 2];
  for (const kick of kicks) {
    if (!collides(rotated, state.activePiece.x + kick, state.activePiece.y)) {
      state.activePiece.matrix = rotated;
      state.activePiece.x += kick;
      state.lockTimer = 0;
      updateGhost();
      pushEvent(direction > 0 ? "符文石块顺时针旋转。" : "符文石块逆时针旋转。");
      return true;
    }
  }
  return false;
}

function mergeActivePiece() {
  if (!state.activePiece) return;
  state.activePiece.matrix.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (!value) return;
      const boardX = state.activePiece.x + colIndex;
      const boardY = state.activePiece.y + rowIndex;
      if (boardY >= 0 && boardY < BOARD_ROWS && boardX >= 0 && boardX < BOARD_COLS) {
        state.board[boardY][boardX] = "solid";
        state.erosionTimers[boardY][boardX] = 0;
        state.sandRest[boardY][boardX] = 0;
      }
    });
  });
}

function markErodingCell(row, col) {
  if (state.board[row][col] !== "solid" || state.erosionTimers[row][col] > 0) {
    return false;
  }
  state.board[row][col] = "eroding";
  state.erosionTimers[row][col] = EROSION_DELAY_MS;
  state.sandRest[row][col] = 0;
  return true;
}

function scanForErosion(reason = "settle") {
  let marked = 0;
  let released = 0;

  for (let row = BOARD_ROWS - 2; row >= 0; row -= 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      const kind = state.board[row][col];
      const below = state.board[row + 1][col];

      if (kind === "solid" && !below) {
        let exposure = 0;
        if (col === 0 || !state.board[row][col - 1]) exposure += 1;
        if (col === BOARD_COLS - 1 || !state.board[row][col + 1]) exposure += 1;
        if (col > 0 && !state.board[row + 1][col - 1]) exposure += 1;
        if (col < BOARD_COLS - 1 && !state.board[row + 1][col + 1]) exposure += 1;
        if (exposure > 0 && markErodingCell(row, col)) {
          marked += 1;
        }
      } else if (kind === "packed" && !below) {
        state.board[row][col] = "sand";
        state.sandRest[row][col] = 0;
        released += 1;
      }
    }
  }

  if (reason === "lock" && marked > 0) {
    pushEvent(`落地后有 ${marked} 格石砖开始风化。`);
  } else if (reason === "consume" && (marked > 0 || released > 0)) {
    pushEvent(`吞沙后释放 ${marked + released} 格结构，沙层重新流动。`);
  }

  return { marked, released };
}

function updateErosion(ms) {
  let converted = 0;
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      if (state.board[row][col] !== "eroding") continue;
      state.erosionTimers[row][col] = Math.max(0, state.erosionTimers[row][col] - ms);
      if (state.erosionTimers[row][col] === 0) {
        state.board[row][col] = "sand";
        state.sandRest[row][col] = 0;
        converted += 1;
      }
    }
  }
  return converted;
}

function moveSand(fromRow, fromCol, toRow, toCol) {
  state.board[toRow][toCol] = "sand";
  state.board[fromRow][fromCol] = null;
  state.sandRest[toRow][toCol] = 0;
  state.sandRest[fromRow][fromCol] = 0;
  state.erosionTimers[toRow][toCol] = 0;
  state.erosionTimers[fromRow][fromCol] = 0;
}

function stepSand() {
  let moved = 0;
  let packed = 0;
  const diagonalOrder = Math.floor(state.pressurePhase * 10) % 2 === 0 ? [-1, 1] : [1, -1];

  for (let row = BOARD_ROWS - 1; row >= 0; row -= 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      if (state.board[row][col] !== "sand") continue;
      let destination = null;

      if (isCellEmpty(row + 1, col)) {
        destination = [row + 1, col];
      } else {
        for (const dx of diagonalOrder) {
          if (isCellEmpty(row + 1, col + dx)) {
            destination = [row + 1, col + dx];
            break;
          }
        }
      }

      if (destination) {
        moveSand(row, col, destination[0], destination[1]);
        moved += 1;
        continue;
      }

      state.sandRest[row][col] += 1;
      if (state.sandRest[row][col] >= SAND_REST_STEPS) {
        state.board[row][col] = "packed";
        state.sandRest[row][col] = 0;
        packed += 1;
      }
    }
  }

  return { moved, packed };
}

function updateBoardDynamics(ms) {
  if (state.activePiece || state.consume) {
    return;
  }

  state.erosionScanTimer += ms;
  while (state.erosionScanTimer >= EROSION_SCAN_INTERVAL_MS) {
    state.erosionScanTimer -= EROSION_SCAN_INTERVAL_MS;
    scanForErosion("settle");
  }

  const converted = updateErosion(ms);
  if (converted > 0) {
    pushEvent(`${converted} 格石砖已经风化成流沙。`);
  }

  state.sandStepTimer += ms;
  let moved = 0;
  let packed = 0;
  while (state.sandStepTimer >= SAND_STEP_INTERVAL_MS) {
    state.sandStepTimer -= SAND_STEP_INTERVAL_MS;
    const result = stepSand();
    moved += result.moved;
    packed += result.packed;
  }

  if (packed > 0) {
    pushEvent(`${packed} 格流沙压实成新的承重层。`);
  } else if (moved >= 4) {
    pushEvent(`流沙沿裂缝滑落了 ${moved} 格。`);
  }

  tryAdvanceBoardState();
}

function tryAdvanceBoardState() {
  if (state.consume || hasBoardDynamics()) {
    return false;
  }

  if (queueConsumeRows()) {
    return true;
  }

  if (!state.activePiece && state.waitingForSpawn) {
    spawnNextPiece();
    return true;
  }

  return false;
}

function queueConsumeRows() {
  const rows = [];
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    const filled = state.board[row].filter((kind) => kind && kind !== "consumed").length;
    const stable = state.board[row].filter((kind) => kind === "solid" || kind === "packed").length;
    if (filled >= Math.ceil(BOARD_COLS * 0.9) && stable / Math.max(1, filled) >= 0.6) {
      rows.push(row);
    }
  }

  if (!rows.length) {
    state.lastConsumeRows = 0;
    return false;
  }

  rows.forEach((row) => {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      if (state.board[row][col]) {
        state.board[row][col] = "consumed";
        state.erosionTimers[row][col] = 0;
        state.sandRest[row][col] = 0;
      }
    }
  });

  state.consume = {
    rows,
    timer: CONSUME_DELAY_MS,
  };
  state.lastConsumeRows = rows.length;
  state.consumeCount += rows.length;
  state.goalProgress = Math.min(state.consumeCount, state.goalTotal);
  state.chain = state.chainTimer > 0 ? state.chain + 1 : 1;
  state.chainTimer = CHAIN_WINDOW_MS;
  state.score += 100 * rows.length + Math.max(0, state.chain - 1) * 120;
  pushEvent(`祭坛吞没 ${rows.length} 层沙格，连锁提升到 x${state.chain}。`);
  return true;
}

function resolveConsumeRows() {
  if (!state.consume) return;
  const rowSet = new Set(state.consume.rows);
  state.board = shiftGridAfterRowRemoval(state.board, rowSet, null);
  state.erosionTimers = shiftGridAfterRowRemoval(state.erosionTimers, rowSet, 0);
  state.sandRest = shiftGridAfterRowRemoval(state.sandRest, rowSet, 0);
  state.consume = null;
  state.ruinLevel = 3 + Math.floor(state.consumeCount / 4);
  state.fallInterval = Math.max(220, FALL_INTERVAL_MS - Math.floor(state.consumeCount / 2) * 35);
  scanForErosion("consume");
  tryAdvanceBoardState();
}

function lockPiece() {
  mergeActivePiece();
  state.activePiece = null;
  state.pieceCount += 1;
  state.lockTimer = 0;
  state.waitingForSpawn = true;
  scanForErosion("lock");
  tryAdvanceBoardState();
}

function hardDrop() {
  if (!state.activePiece || state.mode !== "running" || state.consume) return;
  let distance = 0;
  while (stepDown(false)) {
    distance += 1;
  }
  state.score += distance * 2;
  pushEvent(`硬降完成，符文石块下探 ${distance} 格。`);
  lockPiece();
  updateDerivedTelemetry();
  updateText();
}

function holdPiece() {
  if (!state.activePiece || !state.canHold || state.mode !== "running" || state.consume) return;
  const outgoing = state.activePiece.type;
  if (state.holdType) {
    const swapType = state.holdType;
    state.holdType = outgoing;
    state.activePiece = createPiece(swapType, 3, 0);
    if (collides(state.activePiece.matrix, state.activePiece.x, state.activePiece.y)) {
      endGame();
      return;
    }
  } else {
    state.holdType = outgoing;
    spawnNextPiece();
  }
  state.canHold = false;
  state.lockTimer = 0;
  updateGhost();
  pushEvent(`祭坛暂存了 ${outgoing} 形石砖。`);
}

function updateHorizontalInput(ms) {
  if (state.mode !== "running" || state.consume || !state.activePiece) return;

  if (input.left && !input.right) {
    input.leftRepeat -= ms;
    if (input.leftRepeat <= 0) {
      tryMove(-1, 0);
      input.leftRepeat = HORIZONTAL_REPEAT_MS;
    }
  }

  if (input.right && !input.left) {
    input.rightRepeat -= ms;
    if (input.rightRepeat <= 0) {
      tryMove(1, 0);
      input.rightRepeat = HORIZONTAL_REPEAT_MS;
    }
  }
}

function handleConsumeTimer(ms) {
  if (!state.consume) return;
  state.consume.timer -= ms;
  if (state.consume.timer <= 0) {
    resolveConsumeRows();
  }
}

function updateDerivedTelemetry() {
  const counts = countBoardKinds();
  const filledCells = state.board.flat().filter(Boolean).length;
  const topFilledRow = state.board.findIndex((row) => row.some(Boolean));
  const occupiedRatio = filledCells / (BOARD_ROWS * BOARD_COLS);
  const stackRatio = topFilledRow === -1 ? 0 : 1 - topFilledRow / BOARD_ROWS;
  const unstableRatio = filledCells ? (counts.eroding + counts.sand) / filledCells : 0;
  const pressure = Math.round(
    Math.min(96, 12 + occupiedRatio * 100 + stackRatio * 42 + unstableRatio * 18 + state.chain * 4),
  );
  state.pressure = pressure;

  if (pressure >= 78) {
    state.stability = "critical";
    state.stabilityLabel = "临界";
  } else if (pressure >= 42) {
    state.stability = "strained";
    state.stabilityLabel = "受压";
  } else {
    state.stability = "safe";
    state.stabilityLabel = "稳固";
  }
}

function updateText() {
  const counts = countBoardKinds();
  const nextType = state.nextQueue[0] || state.activePiece?.type || "J";
  const nextMatrix = PIECES[nextType]?.matrix || PIECES.J.matrix;
  const holdMatrix = state.holdType ? PIECES[state.holdType].matrix : null;
  const sessionLabels = {
    hero: "待命",
    running: "试炼进行中",
    paused: "已暂停",
    gameover: "试炼终结",
  };

  elements.ruinLevel.textContent = String(state.ruinLevel).padStart(2, "0");
  elements.score.textContent = state.score.toLocaleString("en-US").padStart(6, "0");
  elements.chain.textContent = state.chain > 0 ? `x${state.chain}` : "x0";
  elements.pressure.textContent = `${Math.round(state.pressure)}%`;
  elements.pressureFill.style.width = `${state.pressure}%`;
  elements.stability.textContent = state.stabilityLabel;
  elements.goal.textContent = `${state.goalProgress} / ${state.goalTotal}`;
  elements.goalHeadline.textContent = `在沙井完全埋没前触发 ${state.goalTotal} 次吞沙。`;
  elements.sessionState.textContent = sessionLabels[state.mode] || state.mode;
  elements.sessionState.classList.toggle("status-chip--active", state.mode === "running");
  elements.wellStatus.textContent = sessionLabels[state.mode] || state.mode;
  elements.wellNote.textContent = state.consume
    ? `机关开启中 · ${state.consume.rows.length} 层吞沙 · 连锁窗口 ${Math.ceil(state.chainTimer / 100) / 10}s`
    : !state.activePiece && state.waitingForSpawn
      ? `风化 ${counts.eroding} · 流沙 ${counts.sand} · 压实 ${counts.packed}`
      : `下落间隔 ${Math.round(state.fallInterval)}ms · 锁定延迟 ${LOCK_DELAY_MS}ms`;
  elements.nextNote.textContent = PIECES[nextType].note;
  elements.holdNote.textContent = state.holdType ? PIECES[state.holdType].note : "暂存区为空，适合保留高风险砖型。";
  elements.startButton.textContent = state.mode === "hero" ? "开始试炼" : "重新试炼";

  elements.log.innerHTML = state.eventLog.slice(0, 3).map((item) => `<li>${item}</li>`).join("");
  populateMiniPiece(elements.next, nextMatrix);
  populateMiniPiece(elements.hold, holdMatrix);
}

function populateMiniPiece(target, matrix) {
  target.innerHTML = "";
  const cells = matrix || Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => 0));
  cells.flat().forEach((cell) => {
    const span = document.createElement("span");
    span.style.opacity = cell ? "1" : "0.18";
    target.appendChild(span);
  });
}

function stepSimulation(ms) {
  const delta = ms / 1000;
  state.dustPhase += delta * (state.mode === "running" ? 0.95 : 0.35);
  state.runePulse += delta * 1.2;
  state.pressurePhase += delta * 0.7;

  if (state.mode !== "running") {
    updateText();
    return;
  }

  if (state.chainTimer > 0) {
    state.chainTimer = Math.max(0, state.chainTimer - ms);
    if (state.chainTimer === 0 && !state.consume) {
      state.chain = 0;
    }
  }

  handleConsumeTimer(ms);
  if (state.consume) {
    updateDerivedTelemetry();
    updateText();
    return;
  }

  if (!state.activePiece) {
    updateBoardDynamics(ms);
    updateDerivedTelemetry();
    updateText();
    return;
  }

  updateHorizontalInput(ms);

  const activeFallInterval = input.softDrop ? SOFT_DROP_INTERVAL_MS : state.fallInterval;
  state.fallTimer += ms;
  while (state.fallTimer >= activeFallInterval) {
    state.fallTimer -= activeFallInterval;
    if (!stepDown(input.softDrop)) {
      break;
    }
  }

  if (state.activePiece && collides(state.activePiece.matrix, state.activePiece.x, state.activePiece.y + 1)) {
    state.lockTimer += ms;
    if (state.lockTimer >= LOCK_DELAY_MS) {
      lockPiece();
    }
  } else {
    state.lockTimer = 0;
  }

  updateDerivedTelemetry();
  updateGhost();
  updateText();
}

function drawScene() {
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#4e2f1e");
  sky.addColorStop(0.25, "#2c1b12");
  sky.addColorStop(1, "#120d0a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  drawDust(width);
  drawTemple(width, height);
  drawWell(width, height);
  drawDangerBand();
  drawBoard();
  drawGhost();
  drawActivePiece();
  drawRunes(width);
  drawOverlay();
}

function drawDust(width) {
  ctx.save();
  for (let i = 0; i < 14; i += 1) {
    const x = ((state.dustPhase * 42 + i * 67) % (width + 140)) - 70;
    const y = 80 + i * 52 + Math.sin(state.dustPhase * 0.8 + i) * 16;
    const radiusX = 56 + (i % 4) * 18;
    const radiusY = 14 + (i % 3) * 6;
    const alpha = 0.035 + (i % 4) * 0.008;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radiusX);
    gradient.addColorStop(0, `rgba(240, 199, 126, ${alpha})`);
    gradient.addColorStop(1, "rgba(240, 199, 126, 0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTemple(width, height) {
  ctx.save();
  ctx.fillStyle = "rgba(20, 13, 10, 0.42)";
  ctx.fillRect(0, 0, width, height);

  const duneGradient = ctx.createLinearGradient(0, height * 0.68, 0, height);
  duneGradient.addColorStop(0, "rgba(175, 123, 71, 0.0)");
  duneGradient.addColorStop(1, "rgba(110, 75, 47, 0.82)");
  ctx.fillStyle = duneGradient;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.bezierCurveTo(width * 0.18, height * 0.72, width * 0.38, height * 0.86, width * 0.52, height * 0.68);
  ctx.bezierCurveTo(width * 0.66, height * 0.56, width * 0.82, height * 0.82, width, height * 0.7);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(37, 24, 18, 0.95)";
  [120, 200, width - 180, width - 100].forEach((x, index) => {
    ctx.fillRect(x, height * 0.12 + index * 8, 26, height * 0.54);
    ctx.fillRect(x - 14, height * 0.12 + index * 8, 54, 18);
  });
  ctx.restore();
}

function drawWell(width, height) {
  const frameX = width * 0.17;
  const frameY = 90;
  const frameW = width * 0.66;
  const frameH = height - 170;

  ctx.save();
  ctx.fillStyle = "rgba(25, 16, 12, 0.76)";
  roundRect(ctx, frameX - 30, frameY - 30, frameW + 60, frameH + 60, 34);
  ctx.fill();

  const frameGradient = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
  frameGradient.addColorStop(0, "rgba(120, 81, 48, 0.92)");
  frameGradient.addColorStop(1, "rgba(58, 37, 24, 0.96)");
  ctx.fillStyle = frameGradient;
  roundRect(ctx, frameX, frameY, frameW, frameH, 26);
  ctx.fill();

  const innerGradient = ctx.createLinearGradient(0, frameY, 0, frameY + frameH);
  innerGradient.addColorStop(0, "rgba(244, 222, 171, 0.06)");
  innerGradient.addColorStop(1, "rgba(16, 10, 8, 0.98)");
  ctx.fillStyle = innerGradient;
  roundRect(ctx, frameX + 22, frameY + 22, frameW - 44, frameH - 44, 18);
  ctx.fill();

  ctx.strokeStyle = "rgba(79, 174, 157, 0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(frameX + 12, frameY + 12);
  ctx.lineTo(frameX + frameW - 12, frameY + 12);
  ctx.lineTo(frameX + frameW - 24, frameY + frameH - 12);
  ctx.lineTo(frameX + 24, frameY + frameH - 12);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawDangerBand() {
  ctx.save();
  ctx.fillStyle = "rgba(209, 95, 78, 0.08)";
  ctx.fillRect(BOARD_X - 12, BOARD_Y, BOARD_COLS * CELL_SIZE - 12, CELL_STEP_Y * 3 + 18);
  ctx.strokeStyle = "rgba(209, 95, 78, 0.3)";
  ctx.beginPath();
  ctx.moveTo(BOARD_X - 10, BOARD_Y + CELL_STEP_Y * 3 + 18);
  ctx.lineTo(BOARD_X + BOARD_COLS * CELL_SIZE - 18, BOARD_Y + CELL_STEP_Y * 3 + 18);
  ctx.stroke();
  ctx.restore();
}

function drawBoard() {
  for (let row = 0; row < state.board.length; row += 1) {
    for (let col = 0; col < state.board[row].length; col += 1) {
      const kind = state.board[row][col];
      if (!kind) continue;
      const x = BOARD_X + col * CELL_SIZE + (row % 2) * 1.5;
      const y = BOARD_Y + row * CELL_STEP_Y;
      drawVoxel(x, y, CELL_SIZE - 6, kind, CELL_SKEW);
    }
  }

  ctx.save();
  ctx.strokeStyle = "rgba(243, 211, 154, 0.12)";
  ctx.lineWidth = 1;
  for (let row = 0; row <= BOARD_ROWS; row += 1) {
    const y = BOARD_Y + row * CELL_STEP_Y;
    ctx.beginPath();
    ctx.moveTo(BOARD_X - 8, y);
    ctx.lineTo(BOARD_X + CELL_SIZE * BOARD_COLS - 16, y);
    ctx.stroke();
  }
  ctx.restore();

  if (state.consume) {
    const pulse = 0.35 + (Math.sin(state.runePulse * 6) + 1) * 0.16;
    state.consume.rows.forEach((row) => {
      const y = BOARD_Y + row * CELL_STEP_Y + 12;
      const gradient = ctx.createLinearGradient(BOARD_X, y, BOARD_X + CELL_SIZE * BOARD_COLS - 30, y);
      gradient.addColorStop(0, "rgba(79, 174, 157, 0.0)");
      gradient.addColorStop(0.5, `rgba(79, 174, 157, ${pulse})`);
      gradient.addColorStop(1, "rgba(79, 174, 157, 0.0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(BOARD_X - 12, y, 480, 8);
    });
  }
}

function drawGhost() {
  if (!state.activePiece || state.mode === "hero") return;
  const baseX = BOARD_X + state.activePiece.x * CELL_SIZE;
  const baseY = BOARD_Y + state.ghostY * CELL_STEP_Y;

  ctx.save();
  ctx.strokeStyle = "rgba(79, 174, 157, 0.55)";
  ctx.lineWidth = 2;
  state.activePiece.matrix.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (!value) return;
      roundRect(ctx, baseX + colIndex * CELL_SIZE, baseY + rowIndex * CELL_STEP_Y, CELL_SIZE - 8, CELL_SIZE - 8, 10);
      ctx.stroke();
    });
  });
  ctx.restore();
}

function drawActivePiece() {
  if (!state.activePiece) return;
  const baseX = BOARD_X + state.activePiece.x * CELL_SIZE;
  const baseY = BOARD_Y + state.activePiece.y * CELL_STEP_Y;

  state.activePiece.matrix.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (!value) return;
      drawVoxel(baseX + colIndex * CELL_SIZE, baseY + rowIndex * CELL_STEP_Y, CELL_SIZE - 6, "active", CELL_SKEW);
    });
  });
}

function drawRunes(width) {
  const pulse = (Math.sin(state.runePulse * 2.1) + 1) / 2;
  ctx.save();
  ctx.strokeStyle = `rgba(79, 174, 157, ${0.18 + pulse * 0.18})`;
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const x = 102 + i * 84;
    ctx.beginPath();
    ctx.moveTo(x, 76);
    ctx.lineTo(x + 8, 96);
    ctx.lineTo(x - 2, 116);
    ctx.stroke();
  }
  ctx.restore();
}

function drawOverlay() {
  if (state.mode !== "hero" && state.mode !== "paused" && state.mode !== "gameover") {
    return;
  }

  const message =
    state.mode === "hero"
      ? ["按 开始试炼 进入祭坛", "A/D 或 方向键移动 · W/Q 或 上键旋转 · Space 硬降"]
      : state.mode === "paused"
        ? ["祭坛静止中", "按 P 或 Esc 继续试炼"]
        : ["井口已被黄沙掩埋", "点击 开始试炼 重新开始"];

  ctx.save();
  ctx.fillStyle = state.mode === "gameover" ? "rgba(20, 10, 8, 0.58)" : "rgba(20, 10, 8, 0.36)";
  ctx.fillRect(BOARD_X + 18, BOARD_Y + 70, 420, 120);
  ctx.strokeStyle = "rgba(243, 211, 154, 0.18)";
  ctx.strokeRect(BOARD_X + 18, BOARD_Y + 70, 420, 120);
  ctx.fillStyle = "rgba(243, 232, 207, 0.92)";
  ctx.font = '28px "Palatino Linotype", serif';
  ctx.fillText(message[0], BOARD_X + 40, BOARD_Y + 122);
  ctx.fillStyle = "rgba(243, 232, 207, 0.68)";
  ctx.font = '18px "Palatino Linotype", serif';
  ctx.fillText(message[1], BOARD_X + 40, BOARD_Y + 156);
  ctx.restore();
}

function drawVoxel(x, y, size, kind, skew) {
  const palette = {
    solid: ["#d0a66a", "#805233", "#503120"],
    packed: ["#c99c60", "#6f482d", "#4a2d1f"],
    sand: ["#efcd8e", "#c68f4a", "#81552d"],
    eroding: ["#dfa669", "#ab5c39", "#6d3a27"],
    consumed: ["#70d6c2", "#327d71", "#20574f"],
    active: ["#edd6a6", "#b88a3b", "#77502e"],
  };
  const [topColor, sideColor, frontColor] = palette[kind] || palette.solid;

  ctx.save();
  ctx.fillStyle = topColor;
  ctx.beginPath();
  ctx.moveTo(x, y + skew);
  ctx.lineTo(x + skew, y);
  ctx.lineTo(x + size, y);
  ctx.lineTo(x + size - skew, y + skew);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = sideColor;
  ctx.beginPath();
  ctx.moveTo(x + size - skew, y + skew);
  ctx.lineTo(x + size, y);
  ctx.lineTo(x + size, y + size - skew);
  ctx.lineTo(x + size - skew, y + size);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = frontColor;
  ctx.beginPath();
  ctx.moveTo(x, y + skew);
  ctx.lineTo(x + size - skew, y + skew);
  ctx.lineTo(x + size - skew, y + size);
  ctx.lineTo(x, y + size);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 231, 189, 0.12)";
  ctx.strokeRect(x + 0.5, y + skew + 0.5, size - skew, size - skew - 0.5);

  if (kind === "eroding" || kind === "consumed") {
    ctx.fillStyle = kind === "consumed" ? "rgba(112, 214, 194, 0.4)" : "rgba(243, 211, 154, 0.38)";
    ctx.beginPath();
    ctx.arc(x + size * 0.62, y + size * 0.78, 2.2, 0, Math.PI * 2);
    ctx.arc(x + size * 0.48, y + size * 0.68, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  if (kind === "active") {
    ctx.strokeStyle = "rgba(79, 174, 157, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1.5, y + skew + 1.5, size - skew - 3, size - skew - 3);
  }
  ctx.restore();
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function renderFrame(timestamp) {
  if (!state.lastTimestamp) {
    state.lastTimestamp = timestamp;
  }
  const ms = Math.min(48, timestamp - state.lastTimestamp || 16);
  state.lastTimestamp = timestamp;
  if (!HAS_VIRTUAL_TIME) {
    stepSimulation(ms);
  }
  drawScene();
  window.requestAnimationFrame(renderFrame);
}

function getRenderableState() {
  return JSON.stringify({
    coordinateSystem: {
      origin: "top-left of board render area",
      x: "right",
      y: "down",
    },
    mode: state.mode,
    title: state.title,
    ruinLevel: state.ruinLevel,
    score: state.score,
    chain: state.chain,
    pressure: Math.round(state.pressure),
    stability: state.stability,
    consumeCount: state.consumeCount,
    waitingForSpawn: state.waitingForSpawn,
    boardKinds: countBoardKinds(),
    holdType: state.holdType,
    nextQueue: state.nextQueue.slice(0, 3),
    activePiece: state.activePiece
      ? {
          type: state.activePiece.type,
          x: state.activePiece.x,
          y: state.activePiece.y,
          ghostY: state.ghostY,
          shape: state.activePiece.matrix,
        }
      : null,
    board: state.board.map((row) => row.map((cell) => cell || "empty")),
    eventLog: state.eventLog.slice(0, 3),
  });
}

function handleDirectionalPress(direction) {
  if (state.mode !== "running" || state.consume || !state.activePiece) return;
  if (direction === "left") {
    tryMove(-1, 0);
    input.leftRepeat = HORIZONTAL_REPEAT_MS;
  } else {
    tryMove(1, 0);
    input.rightRepeat = HORIZONTAL_REPEAT_MS;
  }
  updateDerivedTelemetry();
  updateText();
}

window.render_game_to_text = getRenderableState;
window.advanceTime = (ms) => {
  stepSimulation(ms);
  drawScene();
  return Promise.resolve();
};

window.addEventListener("keydown", (event) => {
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

  if (isGameKey) {
    event.preventDefault();
  }

  if (key === "f") {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    return;
  }

  if (key === "enter" && (state.mode === "hero" || state.mode === "gameover")) {
    startTrial();
    return;
  }

  if ((key === "p" || key === "escape") && state.mode !== "hero" && state.mode !== "gameover") {
    togglePause();
    return;
  }

  if (state.mode !== "running") {
    return;
  }

  if (key === "arrowleft" || key === "a") {
    if (!input.left) {
      input.left = true;
      handleDirectionalPress("left");
    }
    return;
  }

  if (key === "arrowright" || key === "d") {
    if (!input.right) {
      input.right = true;
      handleDirectionalPress("right");
    }
    return;
  }

  if (key === "arrowdown" || key === "s") {
    input.softDrop = true;
    stepDown(true);
    updateDerivedTelemetry();
    updateText();
    return;
  }

  if (key === "arrowup" || key === "w") {
    tryRotate(1);
    updateDerivedTelemetry();
    updateText();
    return;
  }

  if (key === "q") {
    tryRotate(-1);
    updateDerivedTelemetry();
    updateText();
    return;
  }

  if (key === " " || key === "spacebar") {
    hardDrop();
    return;
  }

  if (key === "shift" || key === "c" || key === "b") {
    holdPiece();
    updateDerivedTelemetry();
    updateText();
  }
});

window.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") {
    input.left = false;
    input.leftRepeat = 0;
  }
  if (key === "arrowright" || key === "d") {
    input.right = false;
    input.rightRepeat = 0;
  }
  if (key === "arrowdown" || key === "s") {
    input.softDrop = false;
  }
  if (key === "escape" && document.fullscreenElement) {
    document.exitFullscreen?.();
  }
});

elements.startButton.addEventListener("click", startTrial);
updateGhost();
updateText();
window.requestAnimationFrame(renderFrame);



