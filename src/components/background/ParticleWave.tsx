import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const WAVE_VERTEX = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.65 + uTime * 0.34) * cos(pos.y * 0.6 - uTime * 0.26);
    float w2 = sin((pos.x + pos.y) * 0.45 + uTime * 0.38) * 0.45;
    float disp = (w1 + w2) * 0.22;
    vWave = disp;
    pos.z += disp;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WAVE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIsDark;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered);

    vec3 leftDark = mix(vec3(0.0, 0.898, 1.0), vec3(0.086, 0.545, 1.0), 0.5 + 0.5 * sin(uTime * 0.3));
    vec3 rightDark = mix(vec3(0.588, 0.235, 1.0), vec3(0.714, 0.424, 1.0), 0.5 + 0.5 * cos(uTime * 0.28));
    vec3 leftLight = mix(vec3(0.0, 0.624, 0.741), vec3(0.157, 0.471, 0.906), 0.5);
    vec3 rightLight = vec3(0.502, 0.314, 0.847);

    vec3 leftCol = mix(leftLight, leftDark, uIsDark);
    vec3 rightCol = mix(rightLight, rightDark, uIsDark);

    float sideMix = smoothstep(0.18, 0.82, vUv.x + vWave * 0.25);
    vec3 color = mix(leftCol, rightCol, sideMix);

    float radialFade = smoothstep(0.7, 0.08, dist);
    float crest = smoothstep(-0.2, 0.35, vWave) * 0.45 + 0.55;
    float baseOpacity = mix(0.08, 0.16, uIsDark);
    float alpha = radialFade * crest * baseOpacity;

    gl_FragColor = vec4(color, alpha);
  }
`;

interface ParticleWaveProps {
  theme: 'dark' | 'light';
}

export function ParticleWave({ theme }: ParticleWaveProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(theme === 'dark' ? 1.0 : 0.0);
  isDarkRef.current = theme === 'dark' ? 1.0 : 0.0;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 50);
    camera.position.set(0, 0.45, 6.4);

    // 1. Subtle Atmospheric Wave Mesh
    const uniforms = {
      uTime: { value: 0 },
      uIsDark: { value: isDarkRef.current },
    };

    const planeGeo = new THREE.PlaneGeometry(15, 8.5, 28, 18);
    const planeMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: WAVE_VERTEX,
      fragmentShader: WAVE_FRAGMENT,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(planeGeo, planeMat));

    // 2. Dotted Particle Waves (Cyan/Electric Blue Left -> Purple/Violet Right)
    // Optimized density to keep GPU usage low while retaining smooth ridges
    const cols = isMobile ? 38 : 68;
    const rows = isMobile ? 10 : 17;
    const pCount = cols * rows;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const baseXZ = new Float32Array(pCount * 2);

    const cCyan = new THREE.Color();
    const cBlue = new THREE.Color();
    const cPurple = new THREE.Color();
    const cViolet = new THREE.Color();

    const updateColors = (dark: boolean) => {
      cCyan.set(dark ? '#00E5FF' : '#009FBD');
      cBlue.set(dark ? '#168BFF' : '#2878E7');
      cPurple.set(dark ? '#963CFF' : '#8050D8');
      cViolet.set(dark ? '#B66CFF' : '#8050D8');

      for (let i = 0; i < pCount; i++) {
        const nx = baseXZ[i * 2] / 15.0 + 0.5;
        let col: THREE.Color;
        if (nx < 0.36) {
          col = cCyan.clone().lerp(cBlue, nx / 0.36);
        } else if (nx < 0.64) {
          col = cBlue.clone().lerp(cPurple, (nx - 0.36) / 0.28);
        } else {
          col = cPurple.clone().lerp(cViolet, (nx - 0.64) / 0.36);
        }
        pCol[i * 3] = col.r;
        pCol[i * 3 + 1] = col.g;
        pCol[i * 3 + 2] = col.b;
      }
    };

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1) - 0.5) * 15.0;
        const z = (r / (rows - 1) - 0.5) * 5.6;
        baseXZ[idx * 2] = x;
        baseXZ[idx * 2 + 1] = z;
        pPos[idx * 3] = x;
        pPos[idx * 3 + 1] = -0.8;
        pPos[idx * 3 + 2] = z - 1.2;
        idx++;
      }
    }
    updateColors(isDarkRef.current > 0.5);

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const colAttr = new THREE.BufferAttribute(pCol, 3);
    pGeo.setAttribute('color', colAttr);

    const pMat = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.044,
      vertexColors: true,
      transparent: true,
      opacity: isDarkRef.current > 0.5 ? 0.56 : 0.3,
      blending: isDarkRef.current > 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
    const wavePoints = new THREE.Points(pGeo, pMat);
    wavePoints.rotation.x = 0.2;
    scene.add(wavePoints);

    // Subtle pointer & scroll parallax (keeps animation seamless across all sections)
    const parallax = { mx: 0, my: 0, cx: 0, cy: 0, scrollY: window.scrollY };

    const onPointerMove = (e: PointerEvent) => {
      parallax.mx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.28;
      parallax.my = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.16;
    };
    const onScroll = () => {
      parallax.scrollY = window.scrollY;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let lastDark = isDarkRef.current;

    const renderFrame = (t: number) => {
      const isDark = isDarkRef.current > 0.5;
      if (lastDark !== isDarkRef.current) {
        lastDark = isDarkRef.current;
        updateColors(isDark);
        colAttr.needsUpdate = true;
        pMat.opacity = isDark ? 0.56 : 0.3;
        pMat.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
        pMat.needsUpdate = true;
      }

      const scrollFactor = parallax.scrollY * 0.00055;
      uniforms.uTime.value = t;
      uniforms.uIsDark.value = isDarkRef.current;

      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pCount; i++) {
        const bx = baseXZ[i * 2];
        const bz = baseXZ[i * 2 + 1];
        const hill1 = Math.sin(bx * 0.52 + t * 0.42 + scrollFactor * 1.6) * Math.cos(bz * 0.72 - t * 0.32) * 0.68;
        const hill2 = Math.sin((bx - bz) * 0.4 + t * 0.28 - scrollFactor) * 0.38;
        const edgeLift = Math.pow(Math.abs(bx) / 7.5, 1.45) * 0.52;
        posAttr.setXYZ(i, bx, -0.78 + hill1 + hill2 + edgeLift, bz - 1.2);
      }
      posAttr.needsUpdate = true;

      parallax.cx += (parallax.mx - parallax.cx) * 0.04;
      parallax.cy += (parallax.my - parallax.cy) * 0.04;
      camera.position.x = parallax.cx;
      camera.position.y = 0.45 + parallax.cy - Math.sin(scrollFactor) * 0.14;
      camera.lookAt(0, -0.1, -1.0);

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0.6);
    } else {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (document.hidden) return;
        renderFrame(clock.getElapsedTime());
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      planeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
