import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SKILLS, type SkillCategory, type SkillNode } from '../data/resumeData';

interface SkillGlobe3DProps {
  selectedCategory: SkillCategory | 'All';
  theme?: 'dark' | 'light';
}

interface ProjectedSkill {
  skill: SkillNode;
  x: number;
  y: number;
  zDepth: number;
  matched: boolean;
}

const CATEGORY_COLORS_DARK: Record<SkillCategory, string> = {
  'Backend Development': '#168BFF',
  'Frontend Development': '#B66CFF',
  'Applied AI & Agentic AI': '#00E5FF',
  'Python & AI Services': '#963CFF',
  'Databases & Security': '#00D9A0',
  'Payments & Tools': '#FFB52E',
};

const CATEGORY_COLORS_LIGHT: Record<SkillCategory, string> = {
  'Backend Development': '#2878E7',
  'Frontend Development': '#8050D8',
  'Applied AI & Agentic AI': '#009FBD',
  'Python & AI Services': '#8050D8',
  'Databases & Security': '#059B78',
  'Payments & Tools': '#D99412',
};

export function SkillGlobe3D({ selectedCategory, theme = 'dark' }: SkillGlobe3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [projectedSkills, setProjectedSkills] = useState<ProjectedSkill[]>([]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const catRef = useRef(selectedCategory);
  catRef.current = selectedCategory;
  const isDarkRef = useRef(theme === 'dark');
  isDarkRef.current = theme === 'dark';

  const fibonacciPositions = useMemo(() => {
    const n = SKILLS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return SKILLS.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 2.55;
      return new THREE.Vector3(Math.cos(theta) * radiusAtY * r, y * r, Math.sin(theta) * radiusAtY * r);
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 50);
    camera.position.set(0, 0, 7.2);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Wireframe geosphere core
    const geoSphere = new THREE.IcosahedronGeometry(2.15, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDarkRef.current ? 0x00e5ff : 0x2878e7,
      wireframe: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.12 : 0.14,
    });
    globeGroup.add(new THREE.Mesh(geoSphere, wireMat));

    // Skill nodes in 3D
    const nodeGeo = new THREE.SphereGeometry(0.085, 12, 12);
    const palette = isDarkRef.current ? CATEGORY_COLORS_DARK : CATEGORY_COLORS_LIGHT;
    const nodeMeshes = SKILLS.map((skill, i) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(palette[skill.category]),
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(fibonacciPositions[i]);
      globeGroup.add(mesh);
      return mesh;
    });

    // Connect adjacent nodes on sphere
    const edgeVerts: number[] = [];
    for (let i = 0; i < fibonacciPositions.length; i++) {
      for (let j = i + 1; j < fibonacciPositions.length; j++) {
        if (fibonacciPositions[i].distanceTo(fibonacciPositions[j]) < 1.55) {
          edgeVerts.push(
            fibonacciPositions[i].x,
            fibonacciPositions[i].y,
            fibonacciPositions[i].z,
            fibonacciPositions[j].x,
            fibonacciPositions[j].y,
            fibonacciPositions[j].z
          );
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: isDarkRef.current ? 0x963cff : 0x8050d8,
      transparent: true,
      opacity: isDarkRef.current ? 0.2 : 0.18,
    });
    globeGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

    const drag = { active: false, lastX: 0, lastY: 0, velX: 0.004, velY: 0.001 };

    const onDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.active) return;
      const dx = e.clientX - drag.lastX;
      const dy = e.clientY - drag.lastY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.velX = dx * 0.006;
      drag.velY = dy * 0.006;
      globeGroup.rotation.y += drag.velX;
      globeGroup.rotation.x += drag.velY;
    };
    const onUp = () => {
      drag.active = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let inView = true;
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      observer.observe(container);
    }

    let rafId = 0;
    const tmp = new THREE.Vector3();
    let lastDark = isDarkRef.current;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView && !drag.active) return;

      if (lastDark !== isDarkRef.current) {
        lastDark = isDarkRef.current;
        const nextPal = lastDark ? CATEGORY_COLORS_DARK : CATEGORY_COLORS_LIGHT;
        wireMat.color.setHex(lastDark ? 0x00e5ff : 0x2878e7);
        wireMat.opacity = lastDark ? 0.12 : 0.14;
        edgeMat.color.setHex(lastDark ? 0x963cff : 0x8050d8);
        nodeMeshes.forEach((mesh, idx) => {
          (mesh.material as THREE.MeshBasicMaterial).color.set(nextPal[SKILLS[idx].category]);
        });
      }

      if (!drag.active && !reducedMotion) {
        globeGroup.rotation.y += 0.0032;
        globeGroup.rotation.x += Math.sin(Date.now() * 0.0005) * 0.0008;
      }

      const activeCat = catRef.current;
      nodeMeshes.forEach((mesh, idx) => {
        const matched = activeCat === 'All' || SKILLS[idx].category === activeCat;
        (mesh.material as THREE.MeshBasicMaterial).opacity = matched ? 0.98 : 0.16;
        mesh.scale.setScalar(matched ? (SKILLS[idx].highlight ? 1.35 : 1.0) : 0.65);
      });

      renderer.render(scene, camera);

      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      const items: ProjectedSkill[] = nodeMeshes.map((mesh, idx) => {
        mesh.getWorldPosition(tmp);
        const zDepth = tmp.z;
        tmp.project(camera);
        return {
          skill: SKILLS[idx],
          x: (tmp.x * 0.5 + 0.5) * w,
          y: (-(tmp.y * 0.5) + 0.5) * h,
          zDepth,
          matched: activeCat === 'All' || SKILLS[idx].category === activeCat,
        };
      });
      setProjectedSkills(items);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      geoSphere.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [fibonacciPositions]);

  const activePalette = theme === 'dark' ? CATEGORY_COLORS_DARK : CATEGORY_COLORS_LIGHT;

  return (
    <div
      ref={containerRef}
      className="glass-panel relative h-[430px] w-full cursor-grab active:cursor-grabbing select-none overflow-hidden rounded-3xl"
    >
      <div className="pointer-events-none absolute top-3.5 left-4 z-10 flex items-center gap-2 rounded-full border border-[#DCE5F2] bg-white/90 px-3 py-1 text-[11px] font-mono text-[#101B35] backdrop-blur-md dark:border-[rgba(115,155,220,0.25)] dark:bg-[#0C1630]/85 dark:text-[#B5C1DA]">
        <span className="h-2 w-2 rounded-full bg-[#8050D8] dark:bg-[#963CFF] animate-pulse" />
        3D Skill Constellation · Drag to Spin
      </div>

      {projectedSkills.map((item) => {
        const depthNorm = Math.max(0.2, Math.min(1, (item.zDepth + 2.6) / 5.2));
        const isHovered = hoveredSkill === item.skill.name;
        const opacity = item.matched ? 0.38 + depthNorm * 0.62 : 0.14;
        return (
          <div
            key={item.skill.name}
            onMouseEnter={() => setHoveredSkill(item.skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
            style={{
              left: `${item.x}px`,
              top: `${item.y}px`,
              transform: `translate(-50%, -50%) scale(${isHovered ? 1.15 : 0.78 + depthNorm * 0.25})`,
              opacity,
              zIndex: Math.round(depthNorm * 30),
              borderColor: item.matched ? activePalette[item.skill.category] : 'rgba(115,155,220,0.2)',
            }}
            className="pointer-events-auto absolute cursor-pointer rounded-full border bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#101B35] backdrop-blur-sm transition-transform duration-150 whitespace-nowrap dark:bg-[#080F25]/90 dark:text-[#F5F7FF]"
          >
            {item.skill.name}
          </div>
        );
      })}
    </div>
  );
}
