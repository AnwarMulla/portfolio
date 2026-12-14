import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Globe, MapPin, Sparkles } from 'lucide-react';

function ThreeDGlobe() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 360;
    const height = currentMount.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 3D Wireframe Hologram Globe
    const globeGeo = new THREE.SphereGeometry(2.5, 32, 32);
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0x00f2fe,
      emissive: 0x00f2fe,
      emissiveIntensity: 0.3,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // Inner Glowing Core Sphere
    const innerGeo = new THREE.SphereGeometry(2.1, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xe6c875,
      transparent: true,
      opacity: 0.15,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    globeGroup.add(innerMesh);

    // 📍 Pune, Maharashtra Marker Pin (18.5204° N, 73.8567° E)
    const lat = 18.5204 * (Math.PI / 180);
    const lon = -73.8567 * (Math.PI / 180);
    const r = 2.55;

    const pinX = r * Math.cos(lat) * Math.cos(lon);
    const pinY = r * Math.sin(lat);
    const pinZ = r * Math.cos(lat) * Math.sin(lon);

    const pinGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const pinMat = new THREE.MeshBasicMaterial({ color: 0xe6c875 });
    const pinMesh = new THREE.Mesh(pinGeo, pinMat);
    pinMesh.position.set(pinX, pinY, pinZ);
    globeGroup.add(pinMesh);

    // Glowing Pulse Ring around Pune coordinate
    const ringGeo = new THREE.RingGeometry(0.15, 0.3, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe6c875, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(pinX, pinY, pinZ);
    ringMesh.lookAt(0, 0, 0);
    globeGroup.add(ringMesh);

    // Orbit Ring
    const orbitGeo = new THREE.TorusGeometry(3.2, 0.03, 16, 100);
    const orbitMat = new THREE.MeshStandardMaterial({ color: 0xe6c875, emissive: 0xe6c875, emissiveIntensity: 0.5 });
    const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
    orbitMesh.rotation.x = Math.PI / 3;
    globeGroup.add(orbitMesh);

    // Animation Loop
    let animId;
    let ringScale = 1;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      globeGroup.rotation.y += 0.005;
      orbitMesh.rotation.z += 0.01;

      ringScale = 1 + (Math.sin(Date.now() * 0.004) + 1) * 0.5;
      ringMesh.scale.set(ringScale, ringScale, 1);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="three-globe-card glass-card">
      <div className="globe-header">
        <div className="globe-title">
          <Globe size={18} className="text-cyan" />
          <h4>3D Holographic Globe</h4>
        </div>
        <span className="globe-badge"><Sparkles size={12} /> Pune, India Pin</span>
      </div>

      <div className="globe-viewport" ref={mountRef} />

      <div className="globe-info-banner">
        <MapPin size={15} className="text-gold" />
        <span>Base: Pune, Maharashtra (Open for Worldwide Remote)</span>
      </div>
    </div>
  );
}

export default ThreeDGlobe;
