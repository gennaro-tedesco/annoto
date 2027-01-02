<script setup lang="ts">
import DefaultTheme from "vitepress/theme-without-fonts"
import { useRoute } from "vitepress"
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue"

const route = useRoute()
const reducedMotion = ref(false)
const autoplay = ref(true)

function center(id: string) {
  const el = document.getElementById(id)
  if (!el?.classList.contains("feature-section")) return
  el.scrollIntoView({
    block: "center",
    behavior: reducedMotion.value ? "auto" : "smooth",
  })
}

watch(
  () => [route.path, route.hash] as const,
  async ([, hash]) => {
    if (!hash) return
    await nextTick()
    requestAnimationFrame(() =>
      requestAnimationFrame(() => center(hash.slice(1))),
    )
  },
  { immediate: true },
)

function onSidebarClick(event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (window.innerWidth >= 960) return
  const anchor = (event.target as HTMLElement).closest(".VPSidebar a")
  if (anchor) {
    window.dispatchEvent(new KeyboardEvent("keyup", { key: "Escape" }))
  }
}

onMounted(() => {
  reducedMotion.value = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches
  autoplay.value = !reducedMotion.value
  document.addEventListener("click", onSidebarClick)
})

onUnmounted(() => {
  document.removeEventListener("click", onSidebarClick)
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-info-before>
      <img src="/logo.png" alt="annoto logo" class="hero-logo" />
    </template>
    <template #home-hero-image>
      <figure class="home-terminal" aria-label="annoto demo: extract a hand-written scoresheet to PGN, correct a move and analyse with the engine">
        <figcaption class="home-terminal-title">
          <span class="home-terminal-dot" aria-hidden="true" />
          <span class="home-terminal-dot" aria-hidden="true" />
          <span class="home-terminal-dot" aria-hidden="true" />
          <span class="home-terminal-caption" aria-hidden="true">annoto / demo</span>
        </figcaption>
        <div class="home-demo">
          <video class="home-demo-video" :autoplay="autoplay" loop muted playsinline controls>
            <source
              src="https://github.com/gennaro-tedesco/annoto/releases/download/v0.24.0/demo.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </figure>
    </template>
  </DefaultTheme.Layout>
</template>
