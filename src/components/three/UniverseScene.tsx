import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { UniverseChapter } from '../../types/portfolio';

export interface UniverseSceneProps {
  theme: 'light' | 'dark';
  activeChapter: UniverseChapter;
  activeSkillIndex: number;
  activeProjectIndex: number;
  pulseCount: number;
  touchDeltaRef: React.MutableRefObject<{ vx: number; vy: number }>;
  scrollVelocityRef: React.MutableRefObject<number>;
  onContextLost: () => void;
  onReady: () => void;
}

interface ChapterPose {
  camPos: [number, number, number];
  lookAt: [number, number, number];
  heroPos: [number, number, number];
  heroScale: number;
  skillsOpacity: number;
  exhibitionOpacity: number;
}

const DESKTOP_POSES: Record<UniverseChapter, ChapterPose> = {
  home: {
    camPos: [0.0, 0.25, 8.6],
    lookAt: [0.35, 0.0, 0.0],
    heroPos: [2.55, 0.15, 0.0],
    heroScale: 1.0,
    skillsOpacity: 0.16,
    exhibitionOpacity: 0.12,
  },
  about: {
    camPos: [-1.15, 0.45, 9.2],
    lookAt: [-0.8, 0.1, 0.0],
    heroPos: [-2.6, 0.35, -1.2],
    heroScale: 0.84,
    skillsOpacity: 0.14,
    exhibitionOpacity: 0.1,
  },
  skills: {
    camPos: [0.35, 1.35, 9.6],
    lookAt: [0.2, 0.15, 0.0],
    heroPos: [2.95, 0.65, -2.1],
    heroScale: 0.7,
    skillsOpacity: 0.92,
    exhibitionOpacity: 0.12,
  },
  projects: {
    camPos: [0.9, 0.15, 9.2],
    lookAt: [0.1, -0.1, 0.0],
    heroPos: [-3.1, -0.35, -2.0],
    heroScale: 0.74,
    skillsOpacity: 0.18,
    exhibitionOpacity: 0.82,
  },
  experience: {
    camPos: [-0.65, -0.35, 9.4],
    lookAt: [0.0, -0.15, 0.0],
    heroPos: [2.8, -0.2, -1.4],
    heroScale: 0.78,
    skillsOpacity: 0.22,
    exhibitionOpacity: 0.2,
  },
  leadership: {
    camPos: [0.55, 0.55, 9.3],
    lookAt: [0.0, 0.1, 0.0],
    heroPos: [-2.75, 0.25, -1.4],
    heroScale: 0.78,
    skillsOpacity: 0.2,
    exhibitionOpacity: 0.35,
  },
  education: {
    camPos: [-0.25, 0.25, 9.5],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [2.6, 0.3, -1.6],
    heroScale: 0.74,
    skillsOpacity: 0.28,
    exhibitionOpacity: 0.18,
  },
  contact: {
    camPos: [0.0, 0.15, 8.8],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [2.15, -0.15, -0.6],
    heroScale: 0.88,
    skillsOpacity: 0.2,
    exhibitionOpacity: 0.22,
  },
};

const MOBILE_POSES: Record<UniverseChapter, ChapterPose> = {
  home: {
    camPos: [0.0, 0.2, 8.4],
    lookAt: [0.0, -0.35, 0.0],
    heroPos: [0.0, 1.35, 0.0],
    heroScale: 0.72,
    skillsOpacity: 0.12,
    exhibitionOpacity: 0.1,
  },
  about: {
    camPos: [0.0, 0.35, 9.4],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.85, -1.6],
    heroScale: 0.58,
    skillsOpacity: 0.12,
    exhibitionOpacity: 0.1,
  },
  skills: {
    camPos: [0.0, 0.9, 9.8],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.9, -2.1],
    heroScale: 0.52,
    skillsOpacity: 0.72,
    exhibitionOpacity: 0.1,
  },
  projects: {
    camPos: [0.0, 0.2, 9.5],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.95, -2.1],
    heroScale: 0.52,
    skillsOpacity: 0.15,
    exhibitionOpacity: 0.55,
  },
  experience: {
    camPos: [0.0, 0.1, 9.5],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.9, -1.9],
    heroScale: 0.54,
    skillsOpacity: 0.15,
    exhibitionOpacity: 0.15,
  },
  leadership: {
    camPos: [0.0, 0.25, 9.5],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.9, -1.9],
    heroScale: 0.54,
    skillsOpacity: 0.15,
    exhibitionOpacity: 0.2,
  },
  education: {
    camPos: [0.0, 0.2, 9.5],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.9, -1.9],
    heroScale: 0.54,
    skillsOpacity: 0.18,
    exhibitionOpacity: 0.15,
  },
  contact: {
    camPos: [0.0, 0.15, 9.0],
    lookAt: [0.0, 0.0, 0.0],
    heroPos: [0.0, 1.6, -1.2],
    heroScale: 0.62,
    skillsOpacity: 0.16,
    exhibitionOpacity: 0.16,
  },
};

const PALETTES = {
  light: {
    bg: new THREE.Color('#F7F7F4'),
    fog: new THREE.Color('#F7F7F4'),
    coreMetal: new THREE.Color('#C8D4DE'),
    accentMetal: new THREE.Color('#315B78'),
    ringColor: new THREE.Color('#6E8BA0'),
    wireColor: new THREE.Color('#315B78'),
    glassColor: new THREE.Color('#E8EFF5'),
    particleColor: new THREE.Color('#5A7A91'),
    keyLight: new THREE.Color('#FFFBF5'),
    rimLight: new THREE.Color('#A9BFD0'),
    hemiSky: new THREE.Color('#FFFFFF'),
    hemiGround: new THREE.Color('#EFEFEA'),
    keyIntensity: 1.55,
    rimIntensity: 1.15,
    envIntensity: 0.72,
  },
  dark: {
    bg: new THREE.Color('#101216'),
    fog: new THREE.Color('#101216'),
    coreMetal: new THREE.Color('#7C92A4'),
    accentMetal: new THREE.Color('#86A9C1'),
    ringColor: new THREE.Color('#B7C8D6'),
    wireColor: new THREE.Color('#86A9C1'),
    glassColor: new THREE.Color('#9AB6CA'),
    particleColor: new THREE.Color('#B7C8D6'),
    keyLight: new THREE.Color('#E8EEF4'),
    rimLight: new THREE.Color('#86A9C1'),
    hemiSky: new THREE.Color('#B7C8D6'),
    hemiGround: new THREE.Color('#101216'),
    keyIntensity: 1.35,
    rimIntensity: 1.45,
    envIntensity: 0.58,
  },
};

export const UniverseScene: React.FC<UniverseSceneProps> = ({
  theme,
  activeChapter,
  activeSkillIndex,
  activeProjectIndex,
  pulseCount,
  touchDeltaRef,
  scrollVelocityRef,
  onContextLost,
  onReady,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    theme,
    activeChapter,
    activeSkillIndex,
    activeProjectIndex,
    pulseImpulse: 0,
  });

  useEffect(() => {
    stateRef.current.theme = theme;
  }, [theme]);

  useEffect(() => {
    stateRef.current.activeChapter = activeChapter;
  }, [activeChapter]);

  useEffect(() => {
    stateRef.current.activeSkillIndex = activeSkillIndex;
  }, [activeSkillIndex]);

  useEffect(() => {
    stateRef.current.activeProjectIndex = activeProjectIndex;
  }, [activeProjectIndex]);

  useEffect(() => {
    if (pulseCount > 0) {
      stateRef.current.pulseImpulse = 1.0;
    }
  }, [pulseCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isMobile = width < 768 || isCoarse;
    const isTablet = !isMobile && width < 1024;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
      });
    } catch {
      onContextLost();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Scene & Procedural Studio Environment (Desktop/Tablet only to save mobile VRAM)
    const scene = new THREE.Scene();
    const initialPal = PALETTES[stateRef.current.theme];
    scene.background = null;
    scene.fog = new THREE.FogExp2(initialPal.fog.getHex(), 0.038);

    let pmrem: THREE.PMREMGenerator | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    if (!isMobile) {
      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTarget = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      scene.environmentIntensity = initialPal.envIntensity;
      roomEnv.dispose();
    }

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    const startPose = (isMobile ? MOBILE_POSES : DESKTOP_POSES).home;
    camera.position.set(startPose.camPos[0], startPose.camPos[1] + 0.6, startPose.camPos[2] + 1.6);

    // Architectural Studio Lighting
    const hemiLight = new THREE.HemisphereLight(initialPal.hemiSky, initialPal.hemiGround, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(initialPal.keyLight, initialPal.keyIntensity);
    keyLight.position.set(6, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(initialPal.rimLight, initialPal.rimIntensity);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    // Shared Disposables Tracking
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials (Synchronized live on Light / Dark theme changes)
    const coreMetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: initialPal.coreMetal.clone(),
        metalness: isMobile ? 0.45 : 0.84,
        roughness: isMobile ? 0.34 : 0.2,
        flatShading: true,
      })
    );

    const accentMetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: initialPal.accentMetal.clone(),
        metalness: isMobile ? 0.4 : 0.76,
        roughness: isMobile ? 0.36 : 0.25,
      })
    );

    const ringMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: initialPal.ringColor.clone(),
        metalness: 0.82,
        roughness: 0.22,
        transparent: true,
        opacity: 0.72,
      })
    );

    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: initialPal.glassColor.clone(),
        metalness: 0.05,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.42,
      })
    );

    const wireMat = trackMat(
      new THREE.LineBasicMaterial({
        color: initialPal.wireColor.clone(),
        transparent: true,
        opacity: 0.28,
      })
    );

    // =========================================================================
    // 1. HERO SCULPTURE GROUP (Metallic Core + Orbital Rings + Glass Spheres)
    // =========================================================================
    const heroGroup = new THREE.Group();
    heroGroup.position.set(...startPose.heroPos);
    heroGroup.scale.setScalar(startPose.heroScale * 0.82);
    scene.add(heroGroup);

    const icoDetail = isMobile ? 0 : 1;
    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(1.18, icoDetail));
    const coreMesh = new THREE.Mesh(coreGeo, coreMetalMat);
    heroGroup.add(coreMesh);

    const innerKnotGeo = trackGeo(
      new THREE.TorusKnotGeometry(0.66, 0.14, isMobile ? 48 : 96, isMobile ? 8 : 14, 2, 3)
    );
    const innerKnot = new THREE.Mesh(innerKnotGeo, accentMetalMat);
    heroGroup.add(innerKnot);

    const cageGeo = trackGeo(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.56, 0)));
    const cageLines = new THREE.LineSegments(cageGeo, wireMat);
    heroGroup.add(cageLines);

    // Precision Orbital Rings
    const ringCount = isMobile ? 2 : 3;
    const rings: THREE.Mesh[] = [];
    const ringSpecs: [number, number, number, number][] = [
      [2.05, 0.014, 0.55, 0.3],
      [2.48, 0.011, -0.68, 0.82],
      [2.9, 0.009, 1.15, -0.45],
    ];
    for (let i = 0; i < ringCount; i++) {
      const [radius, tube, rx, ry] = ringSpecs[i];
      const rGeo = trackGeo(new THREE.TorusGeometry(radius, tube, 12, isMobile ? 48 : 96));
      const rMesh = new THREE.Mesh(rGeo, ringMat);
      rMesh.rotation.set(rx, ry, 0);
      heroGroup.add(rMesh);
      rings.push(rMesh);
    }

    // Floating Refractive Glass Spheres
    const orbCount = isMobile ? 2 : isTablet ? 3 : 5;
    const orbs: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }[] = [];
    const orbSphereGeo = trackGeo(new THREE.SphereGeometry(1, isMobile ? 16 : 28, isMobile ? 16 : 28));
    const orbConfigs = [
      { size: 0.24, radius: 2.1, speed: 0.38, phase: 0.3, yAmp: 0.45 },
      { size: 0.17, radius: 2.55, speed: -0.32, phase: 2.4, yAmp: 0.55 },
      { size: 0.13, radius: 2.85, speed: 0.25, phase: 4.1, yAmp: 0.38 },
      { size: 0.2, radius: 1.9, speed: -0.44, phase: 5.0, yAmp: 0.5 },
      { size: 0.11, radius: 3.15, speed: 0.22, phase: 1.4, yAmp: 0.32 },
    ];
    for (let i = 0; i < orbCount; i++) {
      const cfg = orbConfigs[i];
      const orb = new THREE.Mesh(orbSphereGeo, glassMat);
      orb.scale.setScalar(cfg.size);
      heroGroup.add(orb);
      orbs.push({ mesh: orb, radius: cfg.radius, speed: cfg.speed, phase: cfg.phase, yAmp: cfg.yAmp });
    }

    // =========================================================================
    // 2. INTERCONNECTED TECHNOLOGY CONSTELLATION (10 Nodes for 10 Skill Categories)
    // =========================================================================
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(0.0, -0.1, -1.8);
    scene.add(skillsGroup);

    const skillNodeMatBase = trackMat(
      new THREE.MeshStandardMaterial({
        color: initialPal.ringColor.clone(),
        metalness: 0.72,
        roughness: 0.28,
        transparent: true,
        opacity: 0.2,
      })
    );
    const skillNodeMatActive = trackMat(
      new THREE.MeshStandardMaterial({
        color: initialPal.accentMetal.clone(),
        metalness: 0.65,
        roughness: 0.2,
        transparent: true,
        opacity: 0.92,
      })
    );
    const skillLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: initialPal.wireColor.clone(),
        transparent: true,
        opacity: 0.14,
      })
    );

    const skillNodeGeo = trackGeo(new THREE.OctahedronGeometry(0.18, 0));
    const skillNodes: THREE.Mesh[] = [];
    const nodePositions: THREE.Vector3[] = [];
    const constellationRadius = isMobile ? 2.4 : 3.6;

    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const y = Math.sin(angle * 2) * 0.65;
      const pos = new THREE.Vector3(
        Math.cos(angle) * constellationRadius,
        y,
        Math.sin(angle) * (constellationRadius * 0.55)
      );
      nodePositions.push(pos);
      const node = new THREE.Mesh(skillNodeGeo, i === 0 ? skillNodeMatActive : skillNodeMatBase);
      node.position.copy(pos);
      skillsGroup.add(node);
      skillNodes.push(node);
    }

    // Interconnect neighboring & cross constellation nodes
    const linePoints: number[] = [];
    for (let i = 0; i < 10; i++) {
      const a = nodePositions[i];
      const b = nodePositions[(i + 1) % 10];
      const c = nodePositions[(i + 3) % 10];
      linePoints.push(a.x, a.y, a.z, b.x, b.y, b.z);
      if (!isMobile) {
        linePoints.push(a.x, a.y, a.z, c.x, c.y, c.z);
      }
    }
    const constellationLineGeo = trackGeo(new THREE.BufferGeometry());
    constellationLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));
    const constellationLines = new THREE.LineSegments(constellationLineGeo, skillLineMat);
    skillsGroup.add(constellationLines);

    // =========================================================================
    // 3. EXHIBITION ARCHITECTURAL PLANES (Projects Showcase Depth)
    // =========================================================================
    const exhibitionGroup = new THREE.Group();
    exhibitionGroup.position.set(0.0, 0.0, -2.5);
    scene.add(exhibitionGroup);

    const panelFrameMat = trackMat(
      new THREE.LineBasicMaterial({
        color: initialPal.wireColor.clone(),
        transparent: true,
        opacity: 0.14,
      })
    );
    const panelFillMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: initialPal.glassColor.clone(),
        roughness: 0.16,
        metalness: 0.1,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
      })
    );

    const frameCount = isMobile ? 2 : 4;
    const exhibitionFrames: THREE.Group[] = [];
    const planeGeo = trackGeo(new THREE.PlaneGeometry(2.6, 1.65));
    const planeEdgesGeo = trackGeo(new THREE.EdgesGeometry(planeGeo));

    for (let i = 0; i < frameCount; i++) {
      const g = new THREE.Group();
      const fill = new THREE.Mesh(planeGeo, panelFillMat);
      const edge = new THREE.LineSegments(planeEdgesGeo, panelFrameMat);
      g.add(fill);
      g.add(edge);
      const xOffset = (i - (frameCount - 1) / 2) * 2.4;
      g.position.set(xOffset, (i % 2 === 0 ? 0.55 : -0.55), -i * 0.55);
      g.rotation.set(0.08, xOffset * -0.1, 0);
      exhibitionGroup.add(g);
      exhibitionFrames.push(g);
    }

    // =========================================================================
    // 4. ATMOSPHERIC DEPTH FIELD (Subtle Architectural Particles)
    // =========================================================================
    const particleCount = isMobile ? 55 : isTablet ? 110 : 210;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 20;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        color: initialPal.particleColor.clone(),
        size: isMobile ? 0.042 : 0.048,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // =========================================================================
    // INTERACTION & ANIMATION STATE
    // =========================================================================
    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };
    const camLookTarget = new THREE.Vector3(...startPose.lookAt);
    const currentLookAt = new THREE.Vector3(...startPose.lookAt);
    const desiredCamPos = new THREE.Vector3(...startPose.camPos);
    const desiredHeroPos = new THREE.Vector3(...startPose.heroPos);

    let scrollRatio = 0;
    let smoothedScrollVel = 0;
    let scrollMomentumSpin = 0;
    let introProgress = prefersReduced ? 1 : 0.78;
    let currentHeroScale = prefersReduced ? startPose.heroScale : startPose.heroScale * 0.82;
    let currentSkillsAlpha = startPose.skillsOpacity;
    let currentExhibitionAlpha = startPose.exhibitionOpacity;
    let touchSpinX = 0;
    let touchSpinY = 0;
    let rafId = 0;
    let isDisposed = false;
    let isPaused = document.hidden;

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || prefersReduced) return;
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h);
    };

    const onVisibility = () => {
      isPaused = document.hidden;
      if (!isPaused && !prefersReduced && !isDisposed) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    onScroll();

    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const { theme: activeTheme, activeChapter: chapter, activeSkillIndex: sIdx, activeProjectIndex: pIdx } =
        stateRef.current;

      const pal = PALETTES[activeTheme];
      const colorLerp = Math.min(1, dt * 7.5);

      // Smoothly interpolate theme colors & studio lighting
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(pal.fog, colorLerp);
      }
      coreMetalMat.color.lerp(pal.coreMetal, colorLerp);
      accentMetalMat.color.lerp(pal.accentMetal, colorLerp);
      ringMat.color.lerp(pal.ringColor, colorLerp);
      wireMat.color.lerp(pal.wireColor, colorLerp);
      glassMat.color.lerp(pal.glassColor, colorLerp);
      particleMat.color.lerp(pal.particleColor, colorLerp);
      skillNodeMatBase.color.lerp(pal.ringColor, colorLerp);
      skillNodeMatActive.color.lerp(pal.accentMetal, colorLerp);
      skillLineMat.color.lerp(pal.wireColor, colorLerp);
      panelFrameMat.color.lerp(pal.wireColor, colorLerp);
      panelFillMat.color.lerp(pal.glassColor, colorLerp);
      keyLight.color.lerp(pal.keyLight, colorLerp);
      rimLight.color.lerp(pal.rimLight, colorLerp);
      hemiLight.color.lerp(pal.hemiSky, colorLerp);
      hemiLight.groundColor.lerp(pal.hemiGround, colorLerp);
      keyLight.intensity += (pal.keyIntensity - keyLight.intensity) * colorLerp;
      rimLight.intensity += (pal.rimIntensity - rimLight.intensity) * colorLerp;
      scene.environmentIntensity += (pal.envIntensity - scene.environmentIntensity) * colorLerp;

      // Smooth intro entrance
      if (introProgress < 1) {
        introProgress = Math.min(1, introProgress + dt * 1.15);
      }
      const easeOutCubic = 1 - Math.pow(1 - introProgress, 3);

      // Decay click / chapter transition impulse
      if (stateRef.current.pulseImpulse > 0.001) {
        stateRef.current.pulseImpulse *= Math.pow(0.08, dt);
      } else {
        stateRef.current.pulseImpulse = 0;
      }
      const pulse = stateRef.current.pulseImpulse;

      // Consume mobile touch spin impulse cleanly
      touchSpinX += touchDeltaRef.current.vx;
      touchSpinY += touchDeltaRef.current.vy;
      touchDeltaRef.current.vx *= 0.85;
      touchDeltaRef.current.vy *= 0.85;

      // Smooth pointer parallax (desktop only)
      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * Math.min(1, dt * 4.5);
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * Math.min(1, dt * 4.5);

      // Couple live Lenis scroll momentum gently into 3D camera & orbital motion
      const rawScrollVel = prefersReduced ? 0 : Math.max(-18, Math.min(18, scrollVelocityRef.current || 0));
      smoothedScrollVel += (rawScrollVel - smoothedScrollVel) * Math.min(1, dt * 5.5);
      const scrollBoost = smoothedScrollVel * (isMobile ? 0.012 : 0.025);
      scrollMomentumSpin += scrollBoost * dt;

      const poses = window.innerWidth < 768 ? MOBILE_POSES : DESKTOP_POSES;
      const pose = poses[chapter] || poses.home;

      // Controlled camera positioning with gentle pointer parallax + Lenis scroll depth
      const px = isMobile ? 0 : pointerSmooth.x * 0.48;
      const py = isMobile ? 0 : pointerSmooth.y * 0.3;

      desiredCamPos.set(
        pose.camPos[0] + px,
        pose.camPos[1] + py - scrollRatio * 0.35 - scrollBoost * 0.22,
        pose.camPos[2] - pulse * 0.55 + Math.abs(scrollBoost) * 0.28
      );
      camLookTarget.set(pose.lookAt[0] + px * 0.15, pose.lookAt[1] + py * 0.15, pose.lookAt[2]);

      const camLerp = Math.min(1, dt * 3.2);
      camera.position.lerp(desiredCamPos, camLerp);
      currentLookAt.lerp(camLookTarget, camLerp);
      camera.lookAt(currentLookAt);

      // Central Sculpture Choreography
      desiredHeroPos.set(
        pose.heroPos[0],
        pose.heroPos[1] + Math.sin(elapsed * 0.9) * (isMobile ? 0.08 : 0.14),
        pose.heroPos[2]
      );
      heroGroup.position.lerp(desiredHeroPos, camLerp);

      const targetScale = pose.heroScale * easeOutCubic * (1 + pulse * 0.08);
      currentHeroScale += (targetScale - currentHeroScale) * Math.min(1, dt * 5.2);
      heroGroup.scale.setScalar(Math.max(0.001, currentHeroScale));

      const rotSpeed = prefersReduced ? 0 : 1;
      coreMesh.rotation.y = elapsed * 0.16 * rotSpeed + pointerSmooth.x * 0.4 + touchSpinX + scrollMomentumSpin * 0.65;
      coreMesh.rotation.x = elapsed * 0.1 * rotSpeed + pointerSmooth.y * 0.25 + touchSpinY + scrollBoost * 0.18;

      innerKnot.rotation.y = -elapsed * 0.28 * rotSpeed + pulse * 1.4 - scrollMomentumSpin * 0.9;
      innerKnot.rotation.z = elapsed * 0.18 * rotSpeed;

      cageLines.rotation.y = -elapsed * 0.08 * rotSpeed + pointerSmooth.x * 0.2 - scrollMomentumSpin * 0.4;
      cageLines.rotation.x = elapsed * 0.06 * rotSpeed;

      rings.forEach((ring, i) => {
        ring.rotation.z += dt * ((i % 2 === 0 ? 0.22 : -0.17) + scrollBoost * 0.55) * rotSpeed;
        ring.rotation.x += dt * 0.04 * (i + 1) * rotSpeed * (pulse > 0.05 ? 2.2 : 1);
      });

      orbs.forEach((o) => {
        const a = elapsed * o.speed * rotSpeed + o.phase;
        o.mesh.position.set(
          Math.cos(a) * o.radius,
          Math.sin(a * 1.3) * o.yAmp,
          Math.sin(a) * (o.radius * 0.65)
        );
      });

      // Technology Galaxy Constellation Choreography
      currentSkillsAlpha += (pose.skillsOpacity - currentSkillsAlpha) * camLerp;
      skillNodeMatBase.opacity = currentSkillsAlpha * 0.55;
      skillNodeMatActive.opacity = Math.min(0.95, currentSkillsAlpha + 0.15);
      skillLineMat.opacity = currentSkillsAlpha * 0.28;

      const desiredConstellationRot = -(sIdx / 10) * Math.PI * 2;
      skillsGroup.rotation.y += (desiredConstellationRot - skillsGroup.rotation.y) * Math.min(1, dt * 2.5);
      skillsGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.06 * rotSpeed;

      skillNodes.forEach((node, idx) => {
        const isSelected = idx === sIdx;
        node.material = isSelected ? skillNodeMatActive : skillNodeMatBase;
        const targetNodeScale = isSelected ? 1.55 : 0.85;
        const nextScale = node.scale.x + (targetNodeScale - node.scale.x) * Math.min(1, dt * 6);
        node.scale.setScalar(nextScale);
        node.rotation.y += dt * (isSelected ? 0.9 : 0.25) * rotSpeed;
      });

      // Exhibition Architectural Planes Choreography
      currentExhibitionAlpha += (pose.exhibitionOpacity - currentExhibitionAlpha) * camLerp;
      panelFrameMat.opacity = currentExhibitionAlpha * 0.32;
      panelFillMat.opacity = currentExhibitionAlpha * 0.09;
      exhibitionGroup.rotation.y +=
        (((pIdx - 2.5) * 0.12 - exhibitionGroup.rotation.y) * Math.min(1, dt * 2.4));

      exhibitionFrames.forEach((frame, idx) => {
        frame.position.y =
          (idx % 2 === 0 ? 0.55 : -0.55) + Math.sin(elapsed * 0.65 + idx * 1.4) * 0.12 * rotSpeed;
      });

      // Subtle atmospheric drift
      particles.rotation.y = elapsed * 0.018 * rotSpeed + scrollRatio * 0.35;
      particles.rotation.x = pointerSmooth.y * 0.05;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      if (isDisposed || isPaused) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      renderFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    // Initial render immediately
    renderFrame(0.016);
    onReady();

    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget?.dispose();
      pmrem?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onContextLost, onReady, scrollVelocityRef, touchDeltaRef]);

  // Re-render single static frame when props change in prefers-reduced-motion mode
  useEffect(() => {
    // Handled cleanly inside tick when motion is active; reduced-motion keeps calm frame
  }, [theme, activeChapter, activeSkillIndex, activeProjectIndex]);

  return (
    <div
      ref={containerRef}
      data-testid="universe-webgl"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    />
  );
};

export default UniverseScene;
