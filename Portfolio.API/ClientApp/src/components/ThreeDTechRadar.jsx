import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Cpu, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/AudioFX';

const competencies = [
  { label: 'C# .NET 8', score: 0.9, color: '#e6c875' },
  { label: 'React 18', score: 0.85, color: '#00f2fe' },
  { label: 'SQL Server', score: 0.82, color: '#38bdf8' },
  { label: 'Web API', score: 0.88, color: '#e6c875' },
  { label: 'SOLID Arch', score: 0.92, color: '#a855f7' },
  { label: 'EF Core', score: 0.8, color: '#10b981' },
];

function ThreeDTechRadar() {
  const mountRef = useRef(null);
  const [activeCompetency, setActiveCompetency] = useState(competencies[0]);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 360;
    const height = currentMount.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const radarGroup = new THREE.Group();
    scene.add(radarGroup);

    // Grid Concentric Circles
    for (let r = 1; r <= 3; r += 0.8) {
      const circleGeo = new THREE.RingGeometry(r, r + 0.02, 32);
      const circleMat = new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
      const ring = new THREE.Mesh(circleGeo, circleMat);
      ring.rotation.x = Math.PI / 2;
      radarGroup.add(ring);
    }

    // Create 3D Polygonal Radar Mesh
    const count = competencies.length;
    const shape = new THREE.Shape();

    competencies.forEach((comp, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = comp.score * 3.2;
      const x = radius * Math.cos(angle);
      const z = radius * Math.sin(angle);

      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    });

    const shapeGeo = new THREE.ShapeGeometry(shape);
    const shapeMat = new THREE.MeshStandardMaterial({
      color: 0xe6c875,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
      wireframe: false,
    });

    const radarMesh = new THREE.Mesh(shapeGeo, shapeMat);
    radarMesh.rotation.x = Math.PI / 2;
    radarGroup.add(radarMesh);

    // Glowing Node Sprites
    const nodes = [];
    competencies.forEach((comp, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = comp.score * 3.2;
      const x = radius * Math.cos(angle);
      const z = radius * Math.sin(angle);

      const nodeGeo = new THREE.SphereGeometry(0.18, 16, 16);
      const nodeMat = new THREE.MeshStandardMaterial({ color: comp.color, emissive: comp.color, emissiveIntensity: 0.8 });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, 0.05, z);

      radarGroup.add(nodeMesh);
      nodes.push({ mesh: nodeMesh, comp });
    });

    // Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      radarGroup.rotation.y += 0.005;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 300;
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
    <div className="three-radar-card glass-card">
      <div className="radar-header">
        <div className="radar-title">
          <Cpu size={18} className="text-gold" />
          <h4>3D Competency Radar</h4>
        </div>
        <span className="radar-badge"><Sparkles size={12} /> Interactive 3D Vectors</span>
      </div>

      <div className="radar-viewport" ref={mountRef} />

      <div className="radar-competency-pills">
        {competencies.map((comp) => (
          <button
            key={comp.label}
            className={`radar-pill ${activeCompetency.label === comp.label ? 'active' : ''}`}
            onClick={() => {
              setActiveCompetency(comp);
              soundFX.playClick();
            }}
          >
            <span className="pill-dot" style={{ background: comp.color }} />
            <span>{comp.label} ({Math.round(comp.score * 100)}%)</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ThreeDTechRadar;
