import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight, SkipForward } from 'lucide-react';
import { CoBrandLockup, MausqiLogo } from './SeamlessLogos';

interface MausqiIntro3DProps {
  onComplete: () => void;
}

const _vec3 = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

function playAmbientChord(muted: boolean) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [220, 277.18, 329.63, 440];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.035, now + idx * 0.06 + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 1.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 1.9);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2200);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export const MausqiIntro3D: React.FC<MausqiIntro3DProps> = ({ onComplete }) => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  const transitionRef = useRef({
    active: false,
    progress: 0,
    completed: false,
  });
  const pointerRef = useRef({ x: 0, y: 0 });
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloaderDone(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerUnveil = () => {
    if (transitionRef.current.active || transitionRef.current.completed) return;
    transitionRef.current.active = true;
    setIsTransitioning(true);
    playAmbientChord(!soundRef.current);

    if (webglFallback) {
      window.setTimeout(() => {
        transitionRef.current.completed = true;
        onCompleteRef.current();
      }, 650);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerUnveil();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webglFallback]);

  useEffect(() => {
    const mountEl = canvasMountRef.current;
    if (!mountEl) return;

    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setWebglFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let frameId = 0;
    let disposed = false;

    const disposables: Array<{ dispose: () => void }> = [];

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(mountEl.clientWidth || window.innerWidth, mountEl.clientHeight || window.innerHeight);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    mountEl.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    scene = new THREE.Scene();
    scene.background = new THREE.Color('#1B0305');
    scene.fog = new THREE.FogExp2('#1B0305', 0.075);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();
    disposables.push(envTex);

    const width = mountEl.clientWidth || window.innerWidth;
    const height = mountEl.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);
    const baseCamZ = aspect < 0.78 ? 8.8 : aspect < 1.1 ? 7.2 : 6.1;
    const baseCamY = 1.65;
    const lookTargetY = 1.48;
    camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 60);
    camera.position.set(0, baseCamY, baseCamZ);
    camera.lookAt(0, lookTargetY, 0);

    // Three-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight('#8CA4C4', '#2A0709', 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFE4C4', 2.4);
    keyLight.position.set(3.5, 6.2, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#D9A86C', 1.5);
    rimLight.position.set(-4, 3.5, -4);
    scene.add(rimLight);

    const archGlow = new THREE.PointLight('#F5C27D', 2.6, 8, 1.6);
    archGlow.position.set(0, 1.8, -0.35);
    scene.add(archGlow);

    // Procedural dark travertine grain bump texture
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 256;
    bumpCanvas.height = 256;
    const bCtx = bumpCanvas.getContext('2d');
    if (bCtx) {
      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1600; i++) {
        const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
        const y = (Math.sin(i * 78.233) * 23421.631) % 1;
        const px = Math.abs(x) * 256;
        const py = Math.abs(y) * 256;
        const lum = 90 + (i % 70);
        bCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
        bCtx.fillRect(px, py, 3 + (i % 4), 1.5);
      }
    }
    const stoneBump = new THREE.CanvasTexture(bumpCanvas);
    stoneBump.wrapS = stoneBump.wrapT = THREE.RepeatWrapping;
    stoneBump.repeat.set(3, 3);
    stoneBump.anisotropy = renderer.capabilities.getMaxAnisotropy();
    disposables.push(stoneBump);

    // Materials with calibrated PBR contrast
    const oxbloodMat = new THREE.MeshStandardMaterial({
      color: '#41090C',
      roughness: 0.42,
      metalness: 0.12,
      bumpMap: stoneBump,
      bumpScale: 0.015,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: '#D9A86C',
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.7,
      clearcoat: 0.35,
    });
    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: '#F5EBD0',
      roughness: 0.18,
      metalness: 0.02,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const cremaMat = new THREE.MeshStandardMaterial({
      color: '#8E5327',
      roughness: 0.35,
      metalness: 0.05,
    });
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: '#2A0709',
      roughness: 0.78,
      metalness: 0.08,
      bumpMap: stoneBump,
      bumpScale: 0.02,
    });
    const steamMat = new THREE.MeshStandardMaterial({
      color: '#F5EBD0',
      emissive: '#D9A86C',
      emissiveIntensity: 0.32,
      roughness: 0.3,
      transparent: true,
      opacity: 0.78,
    });
    disposables.push(
      oxbloodMat,
      brassMat,
      ceramicMat,
      cremaMat,
      pedestalMat,
      steamMat
    );

    // Stage floor & contact grounding shadow
    const floorGeo = new THREE.CircleGeometry(14, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#190305',
      roughness: 0.88,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    // Radial contact shadow canvas
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 4, 64, 64, 64);
      grad.addColorStop(0, 'rgba(0,0,0,0.75)');
      grad.addColorStop(0.6, 'rgba(0,0,0,0.28)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactGeo = new THREE.CircleGeometry(2.3, 32);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const contactDisc = new THREE.Mesh(contactGeo, contactMat);
    contactDisc.rotation.x = -Math.PI / 2;
    contactDisc.position.y = 0.015;
    scene.add(contactDisc);
    disposables.push(shadowTex, contactGeo, contactMat);

    // Hero composite THREE.Group grounded at bottom-center (y = 0)
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // 1. Pedestal base + brass trim collar
    const plinthGeo = new THREE.CylinderGeometry(1.75, 1.9, 0.22, 48);
    const plinth = new THREE.Mesh(plinthGeo, pedestalMat);
    plinth.position.y = 0.11;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    heroGroup.add(plinth);

    const collarGeo = new THREE.TorusGeometry(1.74, 0.025, 12, 64);
    const collar = new THREE.Mesh(collarGeo, brassMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.225;
    heroGroup.add(collar);
    disposables.push(plinthGeo, collarGeo);

    // 2. Mughal Ogee Archway Pavilion (ExtrudeGeometry)
    const createOgeeArchShape = (outerR: number, innerR: number, heightVal: number) => {
      const shape = new THREE.Shape();
      shape.moveTo(-outerR, 0);
      shape.lineTo(-outerR, heightVal * 0.56);
      shape.bezierCurveTo(
        -outerR,
        heightVal * 0.82,
        -outerR * 0.35,
        heightVal * 0.88,
        0,
        heightVal * 1.06
      );
      shape.bezierCurveTo(
        outerR * 0.35,
        heightVal * 0.88,
        outerR,
        heightVal * 0.82,
        outerR,
        heightVal * 0.56
      );
      shape.lineTo(outerR, 0);
      shape.lineTo(innerR, 0);
      shape.lineTo(innerR, heightVal * 0.55);
      shape.bezierCurveTo(
        innerR,
        heightVal * 0.77,
        innerR * 0.32,
        heightVal * 0.83,
        0,
        heightVal * 0.98
      );
      shape.bezierCurveTo(
        -innerR * 0.32,
        heightVal * 0.83,
        -innerR,
        heightVal * 0.77,
        -innerR,
        heightVal * 0.55
      );
      shape.lineTo(-innerR, 0);
      shape.closePath();
      return shape;
    };

    const archShape = createOgeeArchShape(1.42, 1.18, 2.55);
    const archGeo = new THREE.ExtrudeGeometry(archShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
      curveSegments: 24,
    });
    archGeo.translate(0, 0, -0.11);
    const archMesh = new THREE.Mesh(archGeo, oxbloodMat);
    archMesh.position.y = 0.22;
    archMesh.castShadow = true;
    archMesh.receiveShadow = true;
    heroGroup.add(archMesh);

    const trimShape = createOgeeArchShape(1.22, 1.16, 2.53);
    const trimGeo = new THREE.ExtrudeGeometry(trimShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
      curveSegments: 24,
    });
    trimGeo.translate(0, 0, -0.13);
    const trimMesh = new THREE.Mesh(trimGeo, brassMat);
    trimMesh.position.y = 0.22;
    heroGroup.add(trimMesh);
    disposables.push(archGeo, trimGeo);

    // 3. Handcrafted Espresso Cup, Saucer & Handle
    const vesselGroup = new THREE.Group();
    vesselGroup.position.set(0, 0.23, 0.14);
    heroGroup.add(vesselGroup);

    const saucerPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.46, 0.01),
      new THREE.Vector2(0.68, 0.065),
      new THREE.Vector2(0.7, 0.085),
      new THREE.Vector2(0.66, 0.092),
      new THREE.Vector2(0.42, 0.038),
      new THREE.Vector2(0, 0.032),
    ];
    const saucerGeo = new THREE.LatheGeometry(saucerPts, 40);
    const saucer = new THREE.Mesh(saucerGeo, brassMat);
    saucer.castShadow = true;
    saucer.receiveShadow = true;
    vesselGroup.add(saucer);

    const cupPts = [
      new THREE.Vector2(0, 0.035),
      new THREE.Vector2(0.24, 0.042),
      new THREE.Vector2(0.36, 0.16),
      new THREE.Vector2(0.43, 0.42),
      new THREE.Vector2(0.44, 0.52),
      new THREE.Vector2(0.405, 0.525),
      new THREE.Vector2(0.37, 0.4),
      new THREE.Vector2(0.26, 0.13),
      new THREE.Vector2(0, 0.095),
    ];
    const cupGeo = new THREE.LatheGeometry(cupPts, 40);
    const cup = new THREE.Mesh(cupGeo, ceramicMat);
    cup.castShadow = true;
    cup.receiveShadow = true;
    vesselGroup.add(cup);

    const cupRimGeo = new THREE.TorusGeometry(0.423, 0.014, 10, 48);
    const cupRim = new THREE.Mesh(cupRimGeo, brassMat);
    cupRim.rotation.x = Math.PI / 2;
    cupRim.position.y = 0.522;
    vesselGroup.add(cupRim);

    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, 0.43, 0),
      new THREE.Vector3(0.58, 0.44, 0),
      new THREE.Vector3(0.61, 0.28, 0),
      new THREE.Vector3(0.47, 0.16, 0),
      new THREE.Vector3(0.33, 0.14, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 24, 0.028, 10, false);
    const handle = new THREE.Mesh(handleGeo, ceramicMat);
    handle.castShadow = true;
    vesselGroup.add(handle);

    const cremaGeo = new THREE.CircleGeometry(0.39, 36);
    const crema = new THREE.Mesh(cremaGeo, cremaMat);
    crema.rotation.x = -Math.PI / 2;
    crema.position.y = 0.47;
    vesselGroup.add(crema);
    disposables.push(saucerGeo, cupGeo, cupRimGeo, handleGeo, cremaGeo);

    // 4. Rising S-Curve Steam Ribbons echoing Mausqi's arch logo
    const steamGroup = new THREE.Group();
    steamGroup.position.set(0, 0.54, 0.14);
    heroGroup.add(steamGroup);

    const steamCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0, 0),
      new THREE.Vector3(-0.16, 0.34, 0.04),
      new THREE.Vector3(0.2, 0.78, -0.03),
      new THREE.Vector3(-0.08, 1.24, 0.02),
      new THREE.Vector3(0.06, 1.62, 0),
    ]);
    const steamCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05, 0.08, -0.02),
      new THREE.Vector3(0.12, 0.42, -0.03),
      new THREE.Vector3(-0.15, 0.88, 0.04),
      new THREE.Vector3(0.1, 1.32, 0),
      new THREE.Vector3(-0.02, 1.68, 0),
    ]);
    const steamGeo1 = new THREE.TubeGeometry(steamCurve1, 44, 0.022, 8, false);
    const steamGeo2 = new THREE.TubeGeometry(steamCurve2, 44, 0.015, 8, false);
    const steamMesh1 = new THREE.Mesh(steamGeo1, steamMat);
    const steamMesh2 = new THREE.Mesh(steamGeo2, brassMat);
    steamGroup.add(steamMesh1, steamMesh2);
    disposables.push(steamGeo1, steamGeo2);

    // 5. Floating warm ambient motes via InstancedMesh
    const moteCount = 36;
    const moteGeo = new THREE.SphereGeometry(0.016, 8, 8);
    const moteMat = new THREE.MeshBasicMaterial({
      color: '#F5C27D',
      transparent: true,
      opacity: 0.75,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    motes.frustumCulled = false;
    const moteSeeds = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.sin(i * 4.7) * 1.4,
      y: 0.4 + ((i * 0.37) % 2.4),
      z: Math.cos(i * 3.1) * 0.85,
      speed: 0.14 + (i % 5) * 0.035,
      scale: 0.7 + (i % 4) * 0.25,
    }));
    scene.add(motes);
    disposables.push(moteGeo, moteMat);

    const onPointerMove = (e: PointerEvent) => {
      const rect = mountEl.getBoundingClientRect();
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let camZ = baseCamZ;

    const onResize = () => {
      if (disposed || !mountEl) return;
      const w = mountEl.clientWidth || window.innerWidth;
      const h = mountEl.clientHeight || window.innerHeight;
      const nextAspect = w / Math.max(1, h);
      camZ = nextAspect < 0.78 ? 8.8 : nextAspect < 1.1 ? 7.2 : 6.1;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (!transitionRef.current.active) {
        camera.position.z = camZ;
      }
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lastTimeMs = performance.now();
    const startTimeMs = lastTimeMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastTimeMs) / 1000, 0.1);
      lastTimeMs = nowMs;
      const elapsed = (nowMs - startTimeMs) / 1000;

      // Gentle idle steam & hero breathing
      steamGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.14;
      steamGroup.position.y = 0.54 + Math.sin(elapsed * 1.4) * 0.03;
      archGlow.intensity = 2.4 + Math.sin(elapsed * 1.8) * 0.28;

      for (let i = 0; i < moteCount; i++) {
        const m = moteSeeds[i];
        const yVal = ((m.y + elapsed * m.speed) % 2.6) + 0.35;
        _vec3.set(
          m.x + Math.sin(elapsed * 0.8 + i) * 0.08,
          yVal,
          m.z + Math.cos(elapsed * 0.6 + i) * 0.06
        );
        _scale.setScalar(m.scale);
        _mat4.compose(_vec3, _quat, _scale);
        motes.setMatrixAt(i, _mat4);
      }
      motes.instanceMatrix.needsUpdate = true;

      if (transitionRef.current.active) {
        transitionRef.current.progress = Math.min(
          1,
          transitionRef.current.progress + dt * 0.48
        );
        const p = transitionRef.current.progress;
        const eased = 1 - Math.pow(1 - p, 3);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, 0, 5, dt);
        camera.position.y = THREE.MathUtils.lerp(baseCamY, 1.38, eased);
        camera.position.z = THREE.MathUtils.lerp(camZ, 0.9, eased);
        camera.lookAt(0, lookTargetY, -1.2);

        if (p >= 1 && !transitionRef.current.completed) {
          transitionRef.current.completed = true;
          onCompleteRef.current();
          return;
        }
      } else {
        const targetX = pointerRef.current.x * 0.48;
        const targetY = baseCamY + pointerRef.current.y * 0.18;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, 3.2, dt);
        camera.lookAt(0, lookTargetY, 0);
        heroGroup.rotation.y = THREE.MathUtils.damp(
          heroGroup.rotation.y,
          pointerRef.current.x * 0.14,
          2.6,
          dt
        );
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === mountEl) {
        mountEl.removeChild(canvas);
      }
    };
  }, []);

  return (
    <section
      aria-label="Mausqi Café Interactive Proposal Entrance"
      className={`fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#1B0305] text-[#F5EBD0] transition-opacity duration-700 ${
        isTransitioning ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Preloader Curtain */}
      <div
        aria-hidden={preloaderDone}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-[#210406] transition-opacity duration-500 ${
          preloaderDone ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <MausqiLogo surface="dark" className="h-24 w-auto" />
        <p className="font-mono-tabular text-xs tracking-[0.22em] uppercase text-[#D9A86C]">
          Preparing Bespoke Growth Dossier
        </p>
      </div>

      {/* Band 1: Top Header Bar */}
      <div className="relative z-10 flex shrink-0 items-center justify-between px-5 py-4 sm:px-10 sm:py-5">
        <CoBrandLockup surface="dark" size="sm" />
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'Mute ambient chime' : 'Enable ambient chime'}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D9A86C]/30 bg-[#290709]/95 px-3 py-2 text-xs font-medium text-[#F5EBD0] transition-colors hover:border-[#D9A86C] hover:bg-[#41090C] whitespace-nowrap shrink-0"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#D9A86C]" /> : <VolumeX className="h-3.5 w-3.5 text-[#C9B9A3]" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5EBD0]/20 bg-[#290709]/95 px-3.5 py-2 text-xs font-medium text-[#F5EBD0] transition-colors hover:border-[#F5EBD0]/60 hover:bg-[#41090C] whitespace-nowrap shrink-0"
          >
            <span>Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Band 2: Unobstructed 3D Sculpture Stage */}
      <div className="relative min-h-0 flex-1 w-full">
        <div
          ref={canvasMountRef}
          data-testid="intro-3d-canvas"
          className="h-full w-full cursor-pointer"
          onClick={triggerUnveil}
        />

        {webglFallback && (
          <div className="absolute inset-0 flex items-center justify-center bg-radial from-[#41090C] via-[#210406] to-[#1B0305]">
            <MausqiLogo surface="dark" className="h-44 w-auto" />
          </div>
        )}
      </div>

      {/* Band 3: Compact Bottom Title & CTA Dock (Never overlaps 3D scene) */}
      <div className="relative z-10 shrink-0 border-t border-[#D9A86C]/20 bg-[#1B0305] px-5 pb-6 pt-5 text-center sm:px-10 sm:pb-8 sm:pt-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D9A86C]">
            DHA Phase 8 · Karachi · 3:00 PM to 4:00 AM
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F5EBD0] sm:text-4xl">
            Digital Growth Proposal for Mausqi Café
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={triggerUnveil}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D9A86C] px-6 py-2.5 text-sm font-semibold text-[#210406] transition-transform duration-150 hover:bg-[#E7BA82] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Enter the Proposal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="text-xs text-[#C9B9A3]">
              Click the archway or press Enter
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
