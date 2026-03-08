const BOARD_COLS = 10;
const BOARD_ROWS = 20;
const FALL_INTERVAL_MS = 760;
const SOFT_DROP_INTERVAL_MS = 60;
const LOCK_DELAY_MS = 420;
const CONSUME_DELAY_MS = 360;
const CHAIN_WINDOW_MS = 1000;
const HORIZONTAL_REPEAT_MS = 110;
const EROSION_DELAY_MS = 650;
const EROSION_SCAN_INTERVAL_MS = 130;
const SAND_STEP_INTERVAL_MS = 80;
const SAND_REST_STEPS = 2;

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
    note: "L 形石砖适合封住陡坡边缘。",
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

const DEFAULT_EVENTS = [
  "祭坛待命，先建立稳固底层。",
  "真实 3D 场景会优先服务落点可读性。",
  "锁定后未被支撑的石砖会先风化，再转成流沙。",
];

const KIND_DESCRIPTIONS = {
  solid: "完整石砖，当前仍是稳定承重结构。",
  eroding: "风化中的裂砖，马上会碎成流沙。",
  sand: "可流动的沙格，会继续向下滑落。",
  packed: "已经压实的沙层，能再次承重。",
  consumed: "吞沙机关标记层，马上会被祭坛抽空。",
};

function createEmptyBoard() {
  return Array.from({ length: BOARD_ROWS }, () => Array.from({ length: BOARD_COLS }, () => null));
}

function createValueGrid(value = 0) {
  return Array.from({ length: BOARD_ROWS }, () => Array.from({ length: BOARD_COLS }, () => value));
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

function createInitialState() {
  return {
    title: "砂冢方阵",
    mode: "ready",
    ruinLevel: 1,
    level: 1,
    score: 0,
    chain: 0,
    chainTimer: 0,
    pressure: 10,
    stability: "safe",
    stabilityLabel: "稳固",
    dangerZone: false,
    goalProgress: 0,
    goalTotal: 6,
    consumeCount: 0,
    linesCleared: 0,
    board: createEmptyBoard(),
    boardColor: createValueGrid(null),
    erosionTimers: createValueGrid(0),
    sandRest: createValueGrid(0),
    boardKinds: { solid: 0, eroding: 0, sand: 0, packed: 0, consumed: 0 },
    activePiece: null,
    holdType: null,
    nextQueue: [],
    canHold: true,
    ghostY: 0,
    fallTimer: 0,
    fallInterval: FALL_INTERVAL_MS,
    lockTimer: 0,
    consume: null,
    waitingForSpawn: false,
    erosionScanTimer: 0,
    sandStepTimer: 0,
    rngSeed: 123456789,
    eventLog: [...DEFAULT_EVENTS],
    lastConsumeRows: 0,
    pieceCount: 0,
    tick: 0,
  };
}

function shiftGridAfterRowRemoval(grid, rowSet, filler) {
  const nextGrid = grid.filter((_, rowIndex) => !rowSet.has(rowIndex)).map((row) => [...row]);
  while (nextGrid.length < BOARD_ROWS) {
    nextGrid.unshift(Array.from({ length: BOARD_COLS }, () => filler));
  }
  return nextGrid;
}

// Dune-inspired premium mineral colors
const PIECE_COLORS = {
  I: { hex: 0xdcd6ca, name: "alabaster" },
  O: { hex: 0x453f3c, name: "basalt" },
  T: { hex: 0xb36449, name: "terracotta" },
  S: { hex: 0x69876c, name: "jade" },
  Z: { hex: 0xc99b69, name: "sandstone" },
  L: { hex: 0xb37a40, name: "amber" },
  J: { hex: 0x637082, name: "slate" },
};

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

export function createSandTetrisGame() {
  let state = createInitialState();
  const listeners = new Set();
  const input = {
    left: false,
    right: false,
    softDrop: false,
    leftRepeat: 0,
    rightRepeat: 0,
  };

  function emit() {
    const snapshot = getSnapshot();
    listeners.forEach((listener) => listener(snapshot));
  }

  function resetInputs() {
    input.left = false;
    input.right = false;
    input.softDrop = false;
    input.leftRepeat = 0;
    input.rightRepeat = 0;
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

  function countBoardKinds() {
    const counts = { solid: 0, eroding: 0, sand: 0, packed: 0, consumed: 0 };
    for (let row = 0; row < BOARD_ROWS; row += 1) {
      for (let col = 0; col < BOARD_COLS; col += 1) {
        const kind = state.board[row][col];
        if (kind && kind in counts) {
          counts[kind] += 1;
        }
      }
    }
    state.boardKinds = counts;
    return counts;
  }

  function hasBoardDynamics() {
    const counts = countBoardKinds();
    return counts.eroding > 0 || counts.sand > 0;
  }

  function isCellEmpty(row, col) {
    return row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS && !state.board[row][col];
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

  function updateDerivedTelemetry() {
    const counts = countBoardKinds();
    const filledCells = counts.solid + counts.eroding + counts.sand + counts.packed + counts.consumed;
    const topFilledRow = state.board.findIndex((row) => row.some(Boolean));
    const occupiedRatio = filledCells / (BOARD_ROWS * BOARD_COLS);
    const stackRatio = topFilledRow === -1 ? 0 : 1 - topFilledRow / BOARD_ROWS;
    const unstableRatio = filledCells ? (counts.eroding + counts.sand) / filledCells : 0;
    const pressure = Math.round(
      Math.min(96, 8 + occupiedRatio * 100 + stackRatio * 48 + unstableRatio * 22 + state.chain * 5),
    );
    state.pressure = pressure;
    state.dangerZone = topFilledRow !== -1 && topFilledRow <= 4;

    if (pressure >= 78) {
      state.stability = "critical";
      state.stabilityLabel = "临界";
    } else if (pressure >= 45) {
      state.stability = "strained";
      state.stabilityLabel = "受压";
    } else {
      state.stability = "safe";
      state.stabilityLabel = "稳固";
    }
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

  function updateLevel() {
    const newLevel = 1 + Math.floor(state.linesCleared / 3);
    if (newLevel > state.level) {
      state.level = newLevel;
      pushEvent(`突破第 ${state.level} 层封印，沙流加速！`);
    }
  }

  function resetGame() {
    state = createInitialState();
    state.mode = "running";
    state.eventLog = [
      "试炼启动，祭坛沙井重新张开。",
      "先做平整底层，再利用风化制造连锁。",
      "流沙不会立刻消失，它会继续滑落和压实。",
    ];
    resetInputs();
    ensureQueue();
    spawnNextPiece();
    updateDerivedTelemetry();
    emit();
  }

  function start() {
    resetGame();
  }

  function endGame() {
    state.mode = "gameover";
    state.activePiece = null;
    state.waitingForSpawn = false;
    pushEvent("井口被黄沙封死，试炼结束。按开始试炼重新进入祭坛。");
    updateDerivedTelemetry();
  }

  function togglePause() {
    if (state.mode === "running") {
      state.mode = "paused";
      pushEvent("祭坛机关暂时停转。再次按 P 或 Esc 继续。");
    } else if (state.mode === "paused") {
      state.mode = "running";
      pushEvent("机关重新运转，流沙继续下泄。");
    }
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
    const pieceType = state.activePiece.type;
    state.activePiece.matrix.forEach((row, rowIndex) => {
      row.forEach((value, colIndex) => {
        if (!value) return;
        const boardX = state.activePiece.x + colIndex;
        const boardY = state.activePiece.y + rowIndex;
        if (boardY >= 0 && boardY < BOARD_ROWS && boardX >= 0 && boardX < BOARD_COLS) {
          state.board[boardY][boardX] = "solid";
          state.boardColor[boardY][boardX] = pieceType;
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
    const diagonalOrder = Math.floor(state.tick * 0.5) % 2 === 0 ? [-1, 1] : [1, -1];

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
    state.linesCleared += rows.length;
    state.goalProgress = Math.min(state.consumeCount, state.goalTotal);
    state.chain = state.chainTimer > 0 ? state.chain + 1 : 1;
    state.chainTimer = CHAIN_WINDOW_MS;
    state.score += 100 * rows.length + Math.max(0, state.chain - 1) * 120 + state.level * 10;
    pushEvent(`祭坛吞没 ${rows.length} 层沙格，连锁提升到 x${state.chain}。`);
    updateLevel();
    return true;
  }

  function resolveConsumeRows() {
    if (!state.consume) return;
    const rowSet = new Set(state.consume.rows);
    state.board = shiftGridAfterRowRemoval(state.board, rowSet, null);
    state.boardColor = shiftGridAfterRowRemoval(state.boardColor, rowSet, null);
    state.erosionTimers = shiftGridAfterRowRemoval(state.erosionTimers, rowSet, 0);
    state.sandRest = shiftGridAfterRowRemoval(state.sandRest, rowSet, 0);
    state.consume = null;
    state.ruinLevel = 1 + Math.floor(state.consumeCount / 3);
    state.fallInterval = Math.max(180, FALL_INTERVAL_MS - state.level * 40);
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
    } else if (moved >= 3) {
      pushEvent(`流沙沿裂缝滑落了 ${moved} 格。`);
    }

    tryAdvanceBoardState();
  }

  function internalStep(ms, shouldEmit = true) {
    state.tick += 1;
    if (state.mode !== "running") {
      if (shouldEmit) emit();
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
      if (shouldEmit) emit();
      return;
    }

    if (!state.activePiece) {
      updateBoardDynamics(ms);
      updateDerivedTelemetry();
      if (shouldEmit) emit();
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
    if (shouldEmit) emit();
  }

  function advanceTime(ms) {
    const frame = 1000 / 60;
    let remaining = Math.max(frame, ms);
    while (remaining > 0) {
      const delta = Math.min(frame, remaining);
      internalStep(delta, false);
      remaining -= delta;
    }
    emit();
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
    emit();
  }

  function handleKeyDown(eventLike) {
    const key = (eventLike.key || "").toLowerCase();
    const code = eventLike.code || "";

    if ((code === "Enter" || key === "enter") && (state.mode === "ready" || state.mode === "gameover")) {
      start();
      return;
    }

    if ((key === "p" || key === "escape") && state.mode !== "ready" && state.mode !== "gameover") {
      togglePause();
      emit();
      return;
    }

    if (state.mode !== "running") return;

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
      return;
    }

    if (key === "arrowup" || key === "w") {
      if (tryRotate(1)) {
        updateDerivedTelemetry();
        emit();
      }
      return;
    }

    if (key === "q") {
      if (tryRotate(-1)) {
        updateDerivedTelemetry();
        emit();
      }
      return;
    }

    if (code === "Space" || key === " ") {
      hardDrop();
      emit();
      return;
    }

    if (key === "shift" || code === "ShiftLeft" || code === "ShiftRight" || key === "c" || key === "b") {
      holdPiece();
      updateDerivedTelemetry();
      emit();
    }
  }

  function handleKeyUp(eventLike) {
    const key = (eventLike.key || "").toLowerCase();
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
  }

  function getSnapshot() {
    return {
      title: state.title,
      mode: state.mode,
      ruinLevel: state.ruinLevel,
      level: state.level,
      score: state.score,
      chain: state.chain,
      pressure: state.pressure,
      stability: state.stability,
      stabilityLabel: state.stabilityLabel,
      dangerZone: state.dangerZone,
      goalProgress: state.goalProgress,
      goalTotal: state.goalTotal,
      consumeCount: state.consumeCount,
      linesCleared: state.linesCleared,
      boardKinds: { ...state.boardKinds },
      waitingForSpawn: state.waitingForSpawn,
      fallInterval: state.fallInterval,
      holdType: state.holdType,
      nextQueue: state.nextQueue.slice(0, 3),
      eventLog: state.eventLog.slice(0, 5),
      activePiece: state.activePiece
        ? {
          type: state.activePiece.type,
          x: state.activePiece.x,
          y: state.activePiece.y,
          ghostY: state.ghostY,
          matrix: state.activePiece.matrix.map((row) => [...row]),
        }
        : null,
      consume: state.consume ? { rows: [...state.consume.rows], timer: state.consume.timer } : null,
      board: state.board.map((row) => row.map((cell) => cell || "empty")),
      boardColor: state.boardColor.map((row) => [...row]),
      nextNote: PIECES[state.nextQueue[0]]?.note || "观察井内地形，再决定是否暂存。",
      holdNote: state.holdType ? PIECES[state.holdType].note : "暂存区为空，适合保留高风险砖型。",
    };
  }

  function getTextState() {
    return JSON.stringify({
      coordinateSystem: {
        origin: "top-left of board",
        x: "right",
        y: "down",
      },
      title: state.title,
      mode: state.mode,
      ruinLevel: state.ruinLevel,
      score: state.score,
      chain: state.chain,
      pressure: state.pressure,
      stability: state.stability,
      consumeCount: state.consumeCount,
      waitingForSpawn: state.waitingForSpawn,
      boardKinds: { ...state.boardKinds },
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

  function subscribe(listener) {
    listeners.add(listener);
    listener(getSnapshot());
    return () => listeners.delete(listener);
  }

  function getRawState() {
    return state;
  }

  updateDerivedTelemetry();

  return {
    start,
    togglePause,
    advanceTime,
    handleKeyDown,
    handleKeyUp,
    subscribe,
    getSnapshot,
    getRawState,
    getTextState,
    kindDescriptions: KIND_DESCRIPTIONS,
    pieceCatalog: PIECES,
    pieceColors: PIECE_COLORS,
    board: {
      cols: BOARD_COLS,
      rows: BOARD_ROWS,
    },
  };
}
