<template>
  <div class="app-shell">
    <div class="app-shell__bg app-shell__bg--top"></div>
    <div class="app-shell__bg app-shell__bg--bottom"></div>
    <header class="app-header">
      <RouterLink class="brand" to="/play">
        <span class="brand__eyebrow">Desert Ruins Sand Tetris</span>
        <strong class="brand__title">砂冢方阵</strong>
      </RouterLink>
      <nav class="app-nav">
        <RouterLink to="/play" class="app-nav__link">游戏</RouterLink>
        <RouterLink to="/about" class="app-nav__link">说明</RouterLink>
      </nav>
    </header>
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>
