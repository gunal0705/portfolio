import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  // Lightweight 3D trigonometric wave displacement for organic AI neural pulse
  float neuralWave(vec3 p, float t) {
    float w1 = sin(p.x * 2.4 + t * 1.4) * cos(p.y * 2.2 - t * 1.1);
    float w2 = sin(p.z * 2.7 + t * 1.7) * 0.5;
    float w3 = cos((p.x + p.y + p.z) * 3.1 - t * 2.0) * 0.35;
    return (w1 + w2 + w3) * 0.14;
  }

  void main() {
    float disp = neuralWave(position, uTime);
    disp += (uMouse.x * position.x + uMouse.y * position.y) * 0.06;
    vDisplacement = disp;

    vec3 displaced = position + normal * disp;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIsDark;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.4);

    vec3 deepCoreDark = vec3(0.02, 0.035, 0.106); // #05091B
    vec3 deepCoreLight = vec3(0.157, 0.471, 0.906); // #2878E7
    vec3 deepCore = mix(deepCoreLight, deepCoreDark, uIsDark);

    vec3 cyanGlow = mix(vec3(0.0, 0.624, 0.741), vec3(0.0, 0.898, 1.0), uIsDark);       // #009FBD / #00E5FF
    vec3 blueGlow = mix(vec3(0.157, 0.471, 0.906), vec3(0.086, 0.545, 1.0), uIsDark);  // #2878E7 / #168BFF
    vec3 purpleGlow = mix(vec3(0.502, 0.314, 0.847), vec3(0.588, 0.235, 1.0), uIsDark); // #8050D8 / #963CFF
    vec3 emeraldAccent = mix(vec3(0.02, 0.608, 0.471), vec3(0.0, 0.851, 0.627), uIsDark);

    float pulse = 0.5 + 0.5 * sin(uTime * 1.6 + vDisplacement * 14.0);
    vec3 energy = mix(cyanGlow, blueGlow, 0.45);
    energy = mix(energy, purpleGlow, pulse);
    energy = mix(energy, emeraldAccent, smoothstep(0.08, 0.22, vDisplacement) * 0.38);

    vec3 finalColor = mix(deepCore, energy, fresnel * 0.92 + 0.22);
    float alpha = clamp(mix(0.28, 0.38, uIsDark) + fresnel * 0.58, 0.0, 0.92);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

interface HeroNeuralCanvasProps {
  theme?: 'dark' | 'light';
}

export function HeroNeuralCanvas({ theme = 'dark' }: HeroNeuralCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(theme === 'dark');
  isDarkRef.current = theme === 'dark';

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
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 8.8);

    const rootGroup = new THREE.Group();
    rootGroup.position.x = width >= 1024 ? 2.15 : 0;
    rootGroup.position.y = width >= 1024 ? 0.1 : -0.4;
    scene.add(rootGroup);

    // 1. Central AI Neural Core (Custom Shader)
    const coreUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIsDark: { value: isDarkRef.current ? 1.0 : 0.0 },
    };
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 5);
    const coreMat = new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Inner wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.62, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDarkRef.current ? 0x00e5ff : 0x009fbd,
      wireframe: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.16 : 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // 2. Orbital Vector Rings
    const ringConfigs = [
      { radius: 2.35, tube: 0.012, darkColor: 0x00e5ff, lightColor: 0x009fbd, rot: [Math.PI / 3, 0.25, 0], opacity: 0.42 },
      { radius: 2.85, tube: 0.01, darkColor: 0x963cff, lightColor: 0x8050d8, rot: [-Math.PI / 4, -0.4, 0.3], opacity: 0.36 },
      { radius: 3.35, tube: 0.008, darkColor: 0x168bff, lightColor: 0x2878e7, rot: [Math.PI / 2.2, 0.6, -0.2], opacity: 0.28 },
    ];
    const rings: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; cfg: (typeof ringConfigs)[number] }[] = [];
    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const mat = new THREE.MeshBasicMaterial({
        color: isDarkRef.current ? cfg.darkColor : cfg.lightColor,
        transparent: true,
        opacity: cfg.opacity,
        blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      rootGroup.add(ring);
      rings.push({ mesh: ring, mat, cfg });
    });

    // 3. Orbiting AI / Microservice Satellite Nodes + Synaptic Beams
    const satCount = 14;
    const satellites: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; radius: number; speed: number; phase: number; tilt: number }[] = [];
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satColorsDark = [0x00e5ff, 0x168bff, 0x963cff, 0x00d9a0, 0xffb52e];
    const satColorsLight = [0x009fbd, 0x2878e7, 0x8050d8, 0x059b78, 0xd99412];

    for (let i = 0; i < satCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: isDarkRef.current
          ? satColorsDark[i % satColorsDark.length]
          : satColorsLight[i % satColorsLight.length],
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(satGeo, mat);
      const radius = 2.25 + (i % 4) * 0.42;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 5) * 0.07);
      const phase = (i / satCount) * Math.PI * 2;
      const tilt = ((i % 3) - 1) * 0.55;
      rootGroup.add(mesh);
      satellites.push({ mesh, mat, radius, speed, phase, tilt });
    }

    // Dynamic synaptic connection lines between satellites and core
    const linePositions = new Float32Array(satCount * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: isDarkRef.current ? 0x168bff : 0x2878e7,
      transparent: true,
      opacity: isDarkRef.current ? 0.24 : 0.28,
      blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const synapticLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(synapticLines);

    // 4. Vector Embedding Cloud (responsive particle count)
    const particleCount = isMobile ? 750 : 1400;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);

    const fillParticleColors = (dark: boolean) => {
      const cCyan = new THREE.Color(dark ? 0x00e5ff : 0x009fbd);
      const cBlue = new THREE.Color(dark ? 0x168bff : 0x2878e7);
      const cPurple = new THREE.Color(dark ? 0x963cff : 0x8050d8);
      for (let i = 0; i < particleCount; i++) {
        const mixColor = i % 3 === 0 ? cCyan : i % 3 === 1 ? cBlue : cPurple;
        pColors[i * 3] = mixColor.r;
        pColors[i * 3 + 1] = mixColor.g;
        pColors[i * 3 + 2] = mixColor.b;
      }
    };

    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 6.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    fillParticleColors(isDarkRef.current);

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pColorAttr = new THREE.BufferAttribute(pColors, 3);
    particleGeo.setAttribute('color', pColorAttr);
    const particleMat = new THREE.PointsMaterial({
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.72 : 0.55,
      blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleCloud);

    // Mouse parallax tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rootGroup.position.x = w >= 1024 ? 2.15 : 0;
      rootGroup.position.y = w >= 1024 ? 0.1 : -0.4;
    };
    window.addEventListener('resize', handleResize);

    // Pause continuous rendering when offscreen
    let inView = true;
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      observer.observe(container);
    }

    const clock = new THREE.Clock();
    let rafId = 0;
    let lastTheme = isDarkRef.current;

    const applyThemeMaterials = (dark: boolean) => {
      coreUniforms.uIsDark.value = dark ? 1.0 : 0.0;
      coreMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      coreMat.needsUpdate = true;

      wireMat.color.setHex(dark ? 0x00e5ff : 0x009fbd);
      wireMat.opacity = dark ? 0.16 : 0.22;

      rings.forEach(({ mat, cfg }) => {
        mat.color.setHex(dark ? cfg.darkColor : cfg.lightColor);
        mat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
        mat.needsUpdate = true;
      });

      satellites.forEach((sat, idx) => {
        sat.mat.color.setHex(
          dark ? satColorsDark[idx % satColorsDark.length] : satColorsLight[idx % satColorsLight.length]
        );
      });

      lineMat.color.setHex(dark ? 0x168bff : 0x2878e7);
      lineMat.opacity = dark ? 0.24 : 0.28;
      lineMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      lineMat.needsUpdate = true;

      fillParticleColors(dark);
      pColorAttr.needsUpdate = true;
      particleMat.opacity = dark ? 0.72 : 0.55;
      particleMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      particleMat.needsUpdate = true;
    };

    const renderFrame = (t: number) => {
      if (lastTheme !== isDarkRef.current) {
        lastTheme = isDarkRef.current;
        applyThemeMaterials(lastTheme);
      }

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      coreUniforms.uTime.value = t;
      coreUniforms.uMouse.value.set(currentMouse.x, currentMouse.y);

      coreMesh.rotation.y = t * 0.18 + currentMouse.x * 0.35;
      coreMesh.rotation.x = t * 0.11 + currentMouse.y * 0.25;
      wireMesh.rotation.y = -t * 0.12 + currentMouse.x * 0.2;
      wireMesh.rotation.z = t * 0.08;

      rings.forEach(({ mesh }, idx) => {
        mesh.rotation.z += 0.0025 * (idx % 2 === 0 ? 1 : -1);
        mesh.rotation.y += 0.0015;
      });

      const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
      satellites.forEach((sat, idx) => {
        const angle = t * sat.speed + sat.phase;
        const x = Math.cos(angle) * sat.radius;
        const z = Math.sin(angle) * sat.radius;
        const y = Math.sin(angle * 1.4 + sat.phase) * sat.tilt * 1.3;
        sat.mesh.position.set(x, y, z);
        sat.mesh.rotation.x = t * 1.2;
        sat.mesh.rotation.y = t * 0.9;

        posAttr.setXYZ(idx * 2, x * 0.42, y * 0.42, z * 0.42);
        posAttr.setXYZ(idx * 2 + 1, x, y, z);
      });
      posAttr.needsUpdate = true;

      particleCloud.rotation.y = t * 0.035 + currentMouse.x * 0.12;
      particleCloud.rotation.x = currentMouse.y * 0.08;

      camera.position.x = currentMouse.x * 0.45;
      camera.position.y = 0.3 + currentMouse.y * 0.35;
      camera.lookAt(rootGroup.position.x * 0.35, 0, 0);

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0.6);
    } else {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!inView) return;
        renderFrame(clock.getElapsedTime());
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      satGeo.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
