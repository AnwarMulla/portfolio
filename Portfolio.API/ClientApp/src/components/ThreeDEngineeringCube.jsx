import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ShieldCheck, Cpu, Sparkles } from 'lucide-react';

function ThreeDEngineeringCube() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 360;
    const height = currentMount.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xe6c875, 3, 20);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const group = new THREE.Group();
    scene.add(group);

    // 3D Glass & Gold Prism Cube
    const cubeGeo = new THREE.BoxGeometry(2.0, 2.0, 2.0);
    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0xe6c875,
      emissive: 0xe6c875,
      emissiveIntensity: 0.4,
      wireframe: true,
    });
    const cubeMesh = new THREE.Mesh(cubeGeo, cubeMat);
    group.add(cubeMesh);

    // Inner Glowing Core
    const innerGeo = new THREE.IcosahedronGeometry(1.0, 1);
    const innerMat = new THREE.MeshStandardMaterial({ color: 0x00f2fe, roughness: 0.2, metalness: 0.9 });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      cubeMesh.rotation.y += 0.008;
      cubeMesh.rotation.x += 0.004;
      innerMesh.rotation.y -= 0.012;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 260;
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
    <div className="three-eng-card glass-card">
      <div className="eng-header">
        <div className="eng-title">
          <ShieldCheck size={18} className="text-gold" />
          <h4>3D Engineering Values Prism</h4>
        </div>
        <span className="eng-badge"><Sparkles size={12} /> OOP &amp; SOLID Principles</span>
      </div>

      <div className="eng-viewport" ref={mountRef} />

      <div className="eng-info-banner">
        <Cpu size={15} className="text-cyan" />
        <span>Clean Code • RESTful API Architecture • Scalable Design</span>
      </div>
    </div>
  );
}

export default ThreeDEngineeringCube;
