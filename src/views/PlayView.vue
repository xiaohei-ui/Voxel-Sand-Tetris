<template>
  <section class="play-layout">
    <aside class="play-panel play-panel--stats">
      <div class="panel-head">
        <span class="panel-head__eyebrow">Session</span>
        <h1 class="panel-head__title">{{ snapshot.title }}</h1>
      </div>

      <button id="start-btn" class="primary-button" type="button" @click="startGame">
        {{ snapshot.mode === "ready" ? "开始试炼" : snapshot.mode === "gameover" ? "重新试炼" : "重置试炼" }}
      </button>

      <div class="metric-grid">
        <article class="metric-card">
          <span>Level</span>
          <strong class="val-safe">{{ snapshot.level }}</strong>
        </article>
        <article class="metric-card">
          <span>得分</span>
          <strong>{{ paddedScore }}</strong>
        </article>
      </div>

      <div class="progress-container">
        <div class="progress-header">
          <span>压强</span>
          <span :class="`val-${snapshot.stability}`">{{ snapshot.pressure }}%</span>
        </div>
        <div class="progress-track">
          <div :class="['progress-fill', `progress-fill--${snapshot.stability}`]"
            :style="{ width: snapshot.pressure + '%' }"></div>
        </div>
      </div>

      <div class="metric-grid">
        <article class="metric-card">
          <span>模式</span>
          <strong>{{ modeLabel }}</strong>
        </article>
        <article class="metric-card">
          <span>稳定度</span>
          <strong>{{ snapshot.stabilityLabel }}</strong>
        </article>
      </div>

      <article class="info-card">
        <div class="info-card__head">
          <span>当前阶段</span>
          <strong>第 {{ String(snapshot.ruinLevel).padStart(2, "0") }} 祭坛层</strong>
        </div>
        <p>{{ statusHint }}</p>
      </article>

      <article class="info-card">
        <div class="info-card__head">
          <span>事件记录</span>
          <RouterLink to="/about">查看完整说明</RouterLink>
        </div>
        <ul class="event-list">
          <li v-for="(item, index) in snapshot.eventLog.slice(0, 4)" :key="`${index}-${item}`">{{ item }}</li>
        </ul>
      </article>
    </aside>

    <!-- Center Stage -->
    <main class="app-main">
      <div class="board-head">
        <div>
          <span class="panel-head__eyebrow">Ritual Chamber</span>
          <h2 class="panel-head__title panel-head__title--small">真实 3D 沙井</h2>
        </div>
        <div class="board-head__tags">
          <span class="tag">{{ snapshot.waitingForSpawn ? "板面演化中" : "下落阶段" }}</span>
          <span class="tag tag--accent">吞沙 {{ snapshot.goalProgress }}/{{ snapshot.goalTotal }}</span>
        </div>
      </div>

      <div style="position: relative;">
        <!-- Combo popup overlay -->
        <transition name="combo-fade">
          <div v-if="snapshot.chain >= 2 && snapshot.consume" class="combo-overlay">
            <span class="combo-text">{{ snapshot.chain }}连击</span>
          </div>
        </transition>

        <GameScene :game="game" :state="snapshot" :class="{ 'scene-shell--danger': snapshot.dangerZone }" />
      </div>

      <div class="control-strip">
        <span class="control-pill"><kbd>A</kbd><kbd>D</kbd> 平移</span>
        <span class="control-pill"><kbd>S</kbd> 软降</span>
        <span class="control-pill"><kbd>W</kbd> 顺转</span>
        <span class="control-pill"><kbd>Q</kbd> 逆转</span>
        <span class="control-pill"><kbd>Space</kbd> 快速下落</span>
        <span class="control-pill"><kbd>Shift</kbd> 暂存方块</span>
      </div>
    </main>

    <aside class="play-panel play-panel--side">
      <article class="info-card" style="margin-top: 0">
        <div class="info-card__head">
          <span>接下来预测</span>
        </div>
        <div class="next-queue">
          <div v-for="(type, idx) in snapshot.nextQueue" :key="`nq-${idx}`"
            :class="['next-queue-item', { 'next-queue-item--primary': idx === 0 }]">
            <span :class="['piece-type-label', `color-${type}`]">{{ type }}</span>
            <div class="piece-preview__grid" style="flex: 1">
              <span v-for="(cell, cIdx) in flattenMatrix(matrixFor(type))" :key="`cell-${cIdx}`"
                :class="['piece-preview__cell', cell ? `piece-preview__cell--filled fill-${type}` : '']"></span>
            </div>
          </div>
        </div>
      </article>

      <article class="info-card">
        <div class="info-card__head">
          <span>暂存区</span>
          <strong :class="`color-${snapshot.holdType}`">{{ snapshot.holdType || "空" }}</strong>
        </div>
        <div class="piece-preview">
          <div class="piece-preview__grid">
            <span v-for="(cell, index) in flattenMatrix(matrixFor(snapshot.holdType))" :key="`hold-${index}`"
              :class="['piece-preview__cell', cell ? `piece-preview__cell--filled fill-${snapshot.holdType}` : '']"></span>
          </div>
        </div>
        <p>{{ snapshot.holdNote }}</p>
      </article>

      <article class="info-card">
        <div class="info-card__head">
          <span>板面状态</span>
          <strong>风化 / 流沙 / 压实</strong>
        </div>
        <div class="kind-list">
          <div class="kind-row">
            <span class="kind-dot kind-dot--eroding"></span>
            <span>风化中</span>
            <strong>{{ snapshot.boardKinds.eroding }}</strong>
          </div>
          <div class="kind-row">
            <span class="kind-dot kind-dot--sand"></span>
            <span>流沙</span>
            <strong>{{ snapshot.boardKinds.sand }}</strong>
          </div>
          <div class="kind-row">
            <span class="kind-dot kind-dot--packed"></span>
            <span>压实层</span>
            <strong>{{ snapshot.boardKinds.packed }}</strong>
          </div>
          <div class="kind-row">
            <span class="kind-dot kind-dot--solid"></span>
            <span>稳定石砖</span>
            <strong>{{ snapshot.boardKinds.solid }}</strong>
          </div>
        </div>
      </article>
    </aside>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import GameScene from "../components/GameScene.vue";
import { createSandTetrisGame } from "../game/createSandTetrisGame";

const game = createSandTetrisGame();
const snapshot = ref(game.getSnapshot());
const unsubscribe = game.subscribe((next) => {
  snapshot.value = next;
});

const emptyMatrix = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

const modeLabel = computed(() => {
  const labels = {
    ready: "待命",
    running: "试炼进行中",
    paused: "已暂停",
    gameover: "试炼终结",
  };
  return labels[snapshot.value.mode] || snapshot.value.mode;
});

const paddedScore = computed(() => String(snapshot.value.score).padStart(6, "0"));

const statusHint = computed(() => {
  if (snapshot.value.mode === "ready") {
    return "这一版已经拆成真实游戏页和说明页。先开局，再看锁定后的风化和流沙。";
  }
  if (snapshot.value.mode === "gameover") {
    return "堆叠过高或生成区被堵住时会失败。重新开始后先做平整底层。";
  }
  if (snapshot.value.waitingForSpawn) {
    return "当前没有活动方块，因为锁定后的板面仍在风化、滑落或压实。";
  }
  return "当前是下落阶段。石砖锁定后若下方悬空，会先风化成裂砖，再转成流沙。";
});

function startGame() {
  game.start();
}

function matrixFor(type) {
  return type ? game.pieceCatalog[type].matrix : emptyMatrix;
}

function flattenMatrix(matrix) {
  return matrix.flat();
}

onMounted(() => {
  window.render_game_to_text = () => game.getTextState();
  window.advanceTime = (ms) => {
    game.advanceTime(ms);
    return Promise.resolve();
  };
});

onBeforeUnmount(() => {
  unsubscribe();
  delete window.render_game_to_text;
  delete window.advanceTime;
});
</script>
