# Laura Esam William — Portfolio
React 18 · TypeScript (strict) · Tailwind 3 · React Three Fiber/Three.js · GSAP · Framer Motion · Lucide

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # tsc --noEmit && vite build  -> dist/

Artwork lives in `public/art/` (full) and `public/art/t/` (thumbnails). All project data is in `src/data/projects.ts`.
Three.js and the animation libraries are split into separate chunks, and the 3D scene loads only after the first paint.
