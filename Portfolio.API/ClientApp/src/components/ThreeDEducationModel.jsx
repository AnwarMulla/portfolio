import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GraduationCap, Award, Sparkles } from 'lucide-react';

function ThreeDEducationModel() {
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

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xe6c875, 3, 20);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    // 3D Academic Monolith (Gold & Cyan Glass)
    const baseGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.4, 8);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.2 });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -1.2;
    modelGroup.add(baseMesh);

    // Medal Core (Octahedron Star)
    const starGeo = new THREE.OctahedronGeometry(1.4, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xe6c875,
      emissive: 0xe6c875,
      emissiveIntensity: 0.5,
      metalness: 0.9,
      roughness: 0.1,
    });
    const starMesh = new THREE.Mesh(starGeo, starMat);
    modelGroup.add(starMesh);

    // Orbit Ring
    const orbitGeo = new THREE.TorusGeometry(2.2, 0.04, 16, 100);
    const orbitMat = new THREE.MeshStandardMaterial({ color: 0x00f2fe, emissive: 0x00f2fe, emissiveIntensity: 0.4 });
    const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
    orbitMesh.rotation.x = Math.PI / 4;
    modelGroup.add(orbitMesh);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      starMesh.rotation.y += 0.01;
      starMesh.rotation.x += 0.005;
      orbitMesh.rotation.z += 0.008;
      modelGroup.rotation.y += 0.004;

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
    <div className="three-edu-card glass-card">
      <div className="edu-header">
        <div className="edu-title">
          <GraduationCap size={18} className="text-gold" />
          <h4>3D Academic Emblem</h4>
        </div>
        <span className="edu-badge"><Sparkles size={12} /> B.E. VTU Belagavi</span>
      </div>

      <div className="edu-viewport" ref={mountRef} />

      <div className="edu-info-banner">
        <Award size={15} className="text-cyan" />
        <span>Aggregate: 72.3% | Computer Science &amp; Engineering</span>
      </div>
    </div>
  );
}

export default ThreeDEducationModel;
