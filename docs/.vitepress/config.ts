import type { DefaultTheme } from "vitepress"

import { defineConfig } from "vitepress"
import { groupIconMdPlugin, groupIconVitePlugin } from "vitepress-plugin-group-icons"

export default defineConfig<DefaultTheme.Config>({
  base: "/annoto/",
  title: "annoto — the ultimate chess app",
  description:
    "annoto extracts hand-written chess scoresheets to PGN files and analyses them with a local engine and Lichess integration.",
  cleanUrls: true,
  head: [
    ["link", { rel: "icon", type: "image/png", href: "/annoto/logo.png" }],
    [
      "link",
      {
        rel: "preload",
        href: "/annoto/fonts/geist-1.8.1/Geist-Variable.woff2",
        as: "font",
        type: "font/woff2",
        crossorigin: "anonymous",
      },
    ],
  ],
  sitemap: { hostname: "https://gennaro-tedesco.github.io/annoto/" },
  markdown: {
    config(md) {
      md.use(groupIconMdPlugin)
    },
  },
  vite: {
    plugins: [
      groupIconVitePlugin({
        customIcon: {
          bun: "logos:bun",
          npm: "logos:npm-icon",
          pnpm: "logos:pnpm",
          yarn: "logos:yarn",
        },
      }),
    ],
  },
  themeConfig: {
    logo: { src: "/logo.png", alt: "annoto logo" },
    siteTitle: "annoto",
    nav: [
      { text: "Home", link: "/" },
      { text: "Features", link: "/features/", activeMatch: "^/features/" },
      { text: "Tech stack", link: "/tech/", activeMatch: "^/tech/" },
    ],
    sidebar: [
      { text: "Home", link: "/" },
      {
        text: "Features",
        link: "/features/",
        items: [
          { text: "Scoresheet import", link: "/features/#scoresheet-import" },
          { text: "Engine analysis", link: "/features/#engine-analysis" },
          { text: "Lichess integration", link: "/features/#lichess-integration" },
          { text: "Puzzle integration", link: "/features/#puzzle-integration" },
        ],
      },
      { text: "Tech Stack", link: "/tech/" },
    ],
    search: { provider: "local" },
    socialLinks: [{ icon: "github", link: "https://github.com/gennaro-tedesco/annoto" }],
    docFooter: { prev: false, next: false },
    footer: { copyright: "Copyright © Gennaro Tedesco" },
  },
})
