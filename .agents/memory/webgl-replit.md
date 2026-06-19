---
name: WebGL in Replit preview
description: Three.js WebGL context creation fails in Replit's screenshot/preview sandbox
---

The Replit screenshot tool and its internal browser sandbox do not support WebGL context creation. `THREE.WebGLRenderer` throws/fails silently and the component crashes unless you guard it.

**How to apply:**
Before creating a `THREE.WebGLRenderer`, probe for WebGL with:
```js
const testCanvas = document.createElement('canvas');
const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
if (!gl) { setWebglFailed(true); return; }
```
Then render a CSS-only fallback when `webglFailed` is true.

**Why:** The Replit preview iframe uses a headless/sandboxed renderer with GPU disabled. Real deployment browsers (Chrome, Firefox, Safari on Vercel) fully support WebGL. Without the guard, Three.js components crash the whole React tree.
