<template>
  <section class="about-layout">
    <header class="about-hero panel-like">
      <span class="panel-head__eyebrow">Game Notes</span>
      <h1 class="panel-head__title">说明页</h1>
      <p>
        这一页专门放机制、状态定义和操作说明。真实可玩的内容留在游戏页，不再把所有信息都塞进同一屏。
      </p>
      <RouterLink class="ghost-button" to="/play">返回游戏</RouterLink>
    </header>

    <section class="about-grid">
      <article class="about-card panel-like">
        <h2>你提的问题，对应的调整</h2>
        <ul class="about-list">
          <li>3D 不再只是“方块有斜面”，而是改成 Three.js 场景、透视相机、灯光、阴影和遗迹井体。</li>
          <li>玩法页和说明页拆开，游戏界面只保留必须的 HUD。</li>
          <li>风化、流沙、压实三种状态会分别用不同材质和几何表现。</li>
          <li>后续性能优化会围绕逻辑步进和渲染解耦，而不是继续堆 DOM。</li>
        </ul>
      </article>

      <article class="about-card panel-like">
        <h2>状态说明</h2>
        <div class="about-state">
          <div v-for="(text, key) in kinds" :key="key" class="about-state__row">
            <div class="kind-dot" :class="`kind-dot--${key}`"></div>
            <div>
              <strong>{{ labels[key] }}</strong>
              <p>{{ text }}</p>
            </div>
          </div>
        </div>
      </article>

      <article class="about-card panel-like">
        <h2>控制</h2>
        <ul class="about-list">
          <li><strong>A / D</strong>：左右移动</li>
          <li><strong>W / 上</strong>：顺时针旋转</li>
          <li><strong>Q</strong>：逆时针旋转</li>
          <li><strong>S / 下</strong>：软降</li>
          <li><strong>Space</strong>：硬降</li>
          <li><strong>Shift / C / B</strong>：暂存</li>
          <li><strong>P / Esc</strong>：暂停</li>
          <li><strong>F</strong>：全屏</li>
        </ul>
      </article>

      <article class="about-card panel-like">
        <h2>为什么现在改用 Vue</h2>
        <ul class="about-list">
          <li>UI、页面路由、说明页和 HUD 管理用 Vue 更合适。</li>
          <li>真正的 3D 场景渲染交给 Three.js，不让 DOM 和 Canvas 混在一个脚本里继续膨胀。</li>
          <li>后面加设置页、关卡页、存档和模式切换时，Vue 结构能承受持续开发。</li>
        </ul>
      </article>
    </section>
  </section>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { createSandTetrisGame } from "../game/createSandTetrisGame";

const kinds = createSandTetrisGame().kindDescriptions;
const labels = {
  solid: "稳定石砖",
  eroding: "风化裂砖",
  sand: "流沙",
  packed: "压实层",
  consumed: "吞沙标记层",
};
</script>
