import { defineConfig, Plugin } from 'vite'
import path from 'path'
import { existsSync } from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

/**
 * Provides a virtual /src/main.tsx entry when the actual file is missing
 * (e.g. in Netlify CI where only tracked files are present).
 */
function virtualEntryPlugin(): Plugin {
  const VIRTUAL_ID = '\0virtual:main-entry'
  return {
    name: 'virtual-main-entry',
    enforce: 'pre',
    resolveId(id) {
      if (
        (id === '/src/main.tsx' || id.endsWith('/src/main.tsx')) &&
        !existsSync(path.resolve(process.cwd(), 'src/main.tsx'))
      ) {
        return VIRTUAL_ID
      }
    },
    load(id) {
      if (id === VIRTUAL_ID) {
        // Pure React.createElement — no JSX needed so no transform required
        return `
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '/src/app/App.tsx';
import '/src/styles/index.css';
const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    React.createElement(React.StrictMode, null, React.createElement(App))
  );
}
`
      }
    },
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    virtualEntryPlugin(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})