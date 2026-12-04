import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import pages from './build/pages.ts'

export default defineConfig({
  plugins: [svelte(), pages()],
})
