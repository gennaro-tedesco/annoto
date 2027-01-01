<script setup lang="ts">
import DefaultTheme from "vitepress/theme-without-fonts"
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-info-before>
      <img src="/logo.png" alt="annoto logo" class="hero-logo" />
    </template>
    <template #home-hero-image>
      <div class="demo-row" id="demo">
        <div class="demo-wrapper">
          <video class="demo-video" autoplay loop muted playsinline controls>
            <source
              src="https://github.com/gennaro-tedesco/annoto/releases/download/v0.9.1/demo.mov"
              type="video/mp4"
            />
          </video>
        </div>
        <div class="demo-wrapper">
          <video class="demo-video" autoplay loop muted playsinline controls>
            <source
              src="https://github.com/gennaro-tedesco/annoto/releases/download/v0.9.1/auto_suggestions.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>
    </template>
  </DefaultTheme.Layout>
</template>
