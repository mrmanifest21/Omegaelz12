---
name: GSAP context scope with React refs
description: gsap.context() with React refs emits "Invalid scope" warnings in this project
---

Using `gsap.context(() => {...}, sectionRef)` where `sectionRef` is a React `useRef` object produces repeated "Invalid scope" console warnings in GSAP 3.x.

**How to apply:**
Replace all `gsap.context()` usage with plain `gsap.fromTo/to()` calls and store returned tweens in an array for manual cleanup:
```ts
const animations: gsap.core.Tween[] = [];
animations.push(gsap.fromTo(el, from, to));
return () => { animations.forEach(a => { a.scrollTrigger?.kill(); a.kill(); }); };
```

**Why:** GSAP context scope resolution with React ref objects is unreliable across GSAP 3.x minor versions. Direct element references work consistently and the manual cleanup pattern is equally safe.
