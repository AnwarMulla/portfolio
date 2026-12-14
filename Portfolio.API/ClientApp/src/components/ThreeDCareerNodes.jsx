import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Briefcase, Building2, Sparkles } from 'lucide-react';

function ThreeDCareerNodes() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 360;
    const height = currentMount.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const group = new THREE.Group();
    scene.add(group);

    // 3 Career Nodes (ShreeCom, SMK, Naresh IT)
    const nodePositions = [
      new THREE.Vector3(-2.2, 0, 0),
      new THREE.Vector3(0, 0.6, 0),
      new THREE.Vector3(2.2, -0.2, 0),
    ];

    const nodeColors = [0xe6c875, 0x00f2fe, 0xa855f7];

    nodePositions.forEach((pos, i) => {
      const geo = new THREE.DodecahedronGeometry(0.55, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: nodeColors[i],
        emissive: nodeColors[i],
        emissiveIntensity: 0.5,
        metalness: 0.8,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      group.add(mesh);
    });

    // Connecting Energy Beams
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00f2fe, transparent: true, opacity: 0.6 });
    const points = nodePositions;
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(lineGeo, lineMat);
    group.add(line);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      group.rotation.y += 0.005;
      group.rotation.x += 0.002;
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
    <div className="three-career-card glass-card">
      <div className="career-header">
        <div className="career-title">
          <Briefcase size={18} className="text-gold" />
          <h4>3D Career Milestone Monolith</h4>
        </div>
        <span className="career-badge"><Sparkles size={12} /> Commercial Timeline</span>
      </div>

      <div className="career-viewport" ref={mountRef} />

      <div className="career-info-banner">
        <Building2 size={15} className="text-cyan" />
        <span>ShreeCom InfoTech • SMK Solutions • Naresh IT</span>
      </div>
    </div>
  );
}

export default ThreeDCareerNodes;
