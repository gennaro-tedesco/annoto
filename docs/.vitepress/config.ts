import type { DefaultTheme } from "vitepress"

import { defineConfig } from "vitepress"

export default defineConfig<DefaultTheme.Config>({
  base: "/annoto/",
  title: "annoto — the ultimate chess app",
  description:
    "annoto extracts hand-written chess scoresheets to PGN files and analyses them with a local engine and Lichess integration.",
  head: [["link", { rel: "icon", type: "image/png", href: "/annoto/logo.png" }]],
  themeConfig: {
    logo: { src: "/logo.png", alt: "annoto logo" },
    siteTitle: "annoto",
    nav: [
      { text: "Demo", link: "/#demo" },
      { text: "Features", link: "/#features" },
      { text: "Tech stack", link: "/#tech" },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/gennaro-tedesco/annoto" }],
  },
})
