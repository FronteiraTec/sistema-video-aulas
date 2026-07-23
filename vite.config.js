import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// O site é publicado no GitHub Pages em /<nome-do-repositorio>/.
// Em desenvolvimento a base continua sendo a raiz.
const REPO_NAME = 'sistema-video-aulas'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
}))
