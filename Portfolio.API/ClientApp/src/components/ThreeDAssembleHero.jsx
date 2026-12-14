import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, Move3d, Zap } from 'lucide-react';

function ThreeDAssembleHero() {
  const mountRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAssembled, setIsAssembled] = useState(false);
  const scrollProgressRef = useRef(0);
  const isAssembledRef = useRef(false);

  useEffect(() => {
    isAssembledRef.current = isAssembled;
  }, [isAssembled]);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // --- THREE.JS SCENE SETUP ---
    const width = currentMount.clientWidth || window.innerWidth;
    const height = currentMount.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // --- LIGHTING SETUP ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xe6c875, 2.5); // Gold light
    dirLight1.position.set(10, 12, 10);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x00f2fe, 2.0); // Cyan light
    dirLight2.position.set(-10, -10, -5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffd700, 3, 20);
    scene.add(pointLight);

    // --- MAIN GROUP ---
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Center Core Glowing Wireframe Sphere
    const coreGeo = new THREE.IcosahedronGeometry(1.8, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe6c875,
      emissive: 0xe6c875,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.9,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    // 🪐 DUAL 3D SATURN ORBIT RINGS
    const saturnRing1Geo = new THREE.TorusGeometry(3.6, 0.05, 16, 100);
    const saturnRing1Mat = new THREE.MeshStandardMaterial({
      color: 0xe6c875,
      emissive: 0xe6c875,
      emissiveIntensity: 0.4,
      metalness: 0.9,
    });
    const saturnRing1 = new THREE.Mesh(saturnRing1Geo, saturnRing1Mat);
    saturnRing1.rotation.x = Math.PI / 3;
    saturnRing1.rotation.y = Math.PI / 6;
    mainGroup.add(saturnRing1);

    const saturnRing2Geo = new THREE.TorusGeometry(4.4, 0.04, 16, 100);
    const saturnRing2Mat = new THREE.MeshStandardMaterial({
      color: 0x00f2fe,
      emissive: 0x00f2fe,
      emissiveIntensity: 0.4,
      metalness: 0.9,
    });
    const saturnRing2 = new THREE.Mesh(saturnRing2Geo, saturnRing2Mat);
    saturnRing2.rotation.x = -Math.PI / 4;
    saturnRing2.rotation.y = Math.PI / 4;
    mainGroup.add(saturnRing2);

    // --- 3D FRAGMENTS & GEOMETRIES ---
    const fragmentCount = 130;
    const fragments = [];

    const geometries = [
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      new THREE.TetrahedronGeometry(0.4),
      new THREE.OctahedronGeometry(0.35),
      new THREE.DodecahedronGeometry(0.3),
    ];

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6c875, roughness: 0.3, metalness: 0.8 });
    const cyanMat = new THREE.MeshStandardMaterial({ color: 0x00f2fe, roughness: 0.2, metalness: 0.9 });
    const darkGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
    });

    const materials = [goldMat, cyanMat, darkGlassMat];

    for (let i = 0; i < fragmentCount; i++) {
      const geo = geometries[i % geometries.length];
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(geo, mat);

      const scatterPos = new THREE.Vector3(
        (Math.random() - 0.5) * 24,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16
      );

      const scatterRot = new THREE.Euler(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      );

      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 3.2 + (Math.random() - 0.5) * 0.4;

      const targetPos = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );

      const targetRot = new THREE.Euler(
        (targetPos.x * 0.2) % Math.PI,
        (targetPos.y * 0.2) % Math.PI,
        (targetPos.z * 0.2) % Math.PI
      );

      mesh.position.copy(scatterPos);
      mesh.rotation.copy(scatterRot);

      mainGroup.add(mesh);
      fragments.push({ mesh, scatterPos, scatterRot, targetPos, targetRot });
    }

    // ⚡ 3D CLICK SHOCKWAVE SYSTEM
    const shockwaves = [];
    const createShockwave = (x, y) => {
      const shockGeo = new THREE.RingGeometry(0.1, 0.3, 32);
      const shockMat = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 1.0,
      });
      const ring = new THREE.Mesh(shockGeo, shockMat);
      ring.position.set(x, y, 2);
      scene.add(ring);
      shockwaves.push({ ring, scale: 1, opacity: 1.0 });
    };

    const handleCanvasClick = (e) => {
      const rect = currentMount.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 14 - 7;
      const y = -((e.clientY - rect.top) / rect.height) * 10 + 5;
      createShockwave(x, y);
    };

    currentMount.addEventListener('click', handleCanvasClick);

    // MOUSE PARALLAX & SCROLL
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = currentMount.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      targetMouseX = (x / rect.width - 0.5) * 2;
      targetMouseY = (y / rect.height - 0.5) * 2;
    };

    const handleScroll = () => {
      const heroSection = document.getElementById('home') || document.body;
      const rect = heroSection.getBoundingClientRect();
      const totalScroll = window.innerHeight;
      const scrollY = Math.max(0, -rect.top);
      const progress = Math.min(1, Math.max(0, scrollY / totalScroll));

      scrollProgressRef.current = progress;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);

    // ANIMATION LOOP
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      mainGroup.rotation.y = mouseX * 0.4;
      mainGroup.rotation.x = -mouseY * 0.3;

      // Rotate Saturn Orbit Rings
      saturnRing1.rotation.z += 0.008;
      saturnRing2.rotation.z -= 0.006;
      coreMesh.rotation.y += 0.008;

      pointLight.position.x = mouseX * 10;
      pointLight.position.y = -mouseY * 10;

      const currentProgress = isAssembledRef.current ? 1.0 : scrollProgressRef.current;

      fragments.forEach((frag) => {
        frag.mesh.position.x = THREE.MathUtils.lerp(frag.scatterPos.x, frag.targetPos.x, currentProgress);
        frag.mesh.position.y = THREE.MathUtils.lerp(frag.scatterPos.y, frag.targetPos.y, currentProgress);
        frag.mesh.position.z = THREE.MathUtils.lerp(frag.scatterPos.z, frag.targetPos.z, currentProgress);

        frag.mesh.rotation.x = THREE.MathUtils.lerp(frag.scatterRot.x, frag.targetRot.x, currentProgress);
        frag.mesh.rotation.y = THREE.MathUtils.lerp(frag.scatterRot.y, frag.targetRot.y, currentProgress);
        frag.mesh.rotation.z = THREE.MathUtils.lerp(frag.scatterRot.z, frag.targetRot.z, currentProgress);
      });

      // Animate shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.scale += 0.4;
        sw.opacity -= 0.025;
        sw.ring.scale.set(sw.scale, sw.scale, 1);
        sw.ring.material.opacity = Math.max(0, sw.opacity);

        if (sw.opacity <= 0) {
          scene.remove(sw.ring);
          sw.ring.geometry.dispose();
          sw.ring.material.dispose();
          shockwaves.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      currentMount.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="three-assemble-container">
      <div className="three-canvas-viewport" ref={mountRef} />

      <div className="three-controls-bar glass-card">
        <div className="control-info">
          <Move3d size={16} className="text-gold" />
          <span>3D Scroll Assembly</span>
          <span className="progress-text">{Math.round((isAssembled ? 1 : scrollProgress) * 100)}% Assembled</span>
        </div>

        <div className="control-actions">
          <button
            className={`btn-3d-toggle ${isAssembled ? 'active' : ''}`}
            onClick={() => setIsAssembled(!isAssembled)}
          >
            <Zap size={14} />
            <span>{isAssembled ? 'Scatter' : 'Assemble 3D Shield'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ThreeDAssembleHero;
