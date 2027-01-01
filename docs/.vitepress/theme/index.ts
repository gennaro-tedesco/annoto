import type { Theme } from "vitepress"

import DefaultTheme from "vitepress/theme-without-fonts"
import "./fonts.css"
import "./custom.css"
import Layout from "./Layout.vue"

const theme: Theme = { extends: DefaultTheme, Layout }

export default theme
