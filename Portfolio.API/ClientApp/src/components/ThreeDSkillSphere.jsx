import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Orbit, Sparkles } from 'lucide-react';

const skillsList = [
  { name: 'C# .NET 8', color: '#e6c875', category: 'Backend' },
  { name: 'ASP.NET Core', color: '#e6c875', category: 'Backend' },
  { name: 'React 18', color: '#00f2fe', category: 'Frontend' },
  { name: 'SQL Server', color: '#38bdf8', category: 'Database' },
  { name: 'EF Core', color: '#e6c875', category: 'Backend' },
  { name: 'REST Web API', color: '#00f2fe', category: 'Backend' },
  { name: 'JavaScript ES6+', color: '#38bdf8', category: 'Frontend' },
  { name: 'HTML5 & CSS3', color: '#a855f7', category: 'Frontend' },
  { name: 'Git & GitHub', color: '#10b981', category: 'Tools' },
  { name: 'ASP.NET MVC', color: '#e6c875', category: 'Backend' },
  { name: 'Tailwind CSS', color: '#00f2fe', category: 'Frontend' },
  { name: 'Postman', color: '#10b981', category: 'Tools' },
];

function ThreeDSkillSphere() {
  const mountRef = useRef(null);
  const [selectedSkill, setSelectedSkill] = useState(skillsList[0]);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 400;
    const height = currentMount.clientHeight || 350;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xe6c875, 2.5, 30);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Sphere Group
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Core Glowing Wireframe Sphere
    const coreGeo = new THREE.SphereGeometry(1.6, 24, 24);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00f2fe,
      emissive: 0x00f2fe,
      emissiveIntensity: 0.4,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sphereGroup.add(coreMesh);

    // Outer Orbit Rings
    const ringGeo = new THREE.RingGeometry(3.5, 3.55, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe6c875, side: THREE.DoubleSide, transparent: true, opacity: 0.4 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    sphereGroup.add(ringMesh);

    // Create 3D Canvas Textures & Sprites for Skill Tags
    const nodes = [];
    const count = skillsList.length;
    const radius = 3.8;

    skillsList.forEach((skill, index) => {
      // Golden ratio sphere point placement algorithm
      const phi = Math.acos(-1 + (2 * index) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      // Create Canvas texture for node tag
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');

      // Tag pill background
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = skill.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(8, 8, 240, 48, 24);
      ctx.fill();
      ctx.stroke();

      // Tag text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(skill.name, 128, 32);

      const texture = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(2.2, 0.55, 1);
      sprite.position.set(x, y, z);

      sphereGroup.add(sprite);
      nodes.push({ sprite, skill, initialPos: new THREE.Vector3(x, y, z) });
    });

    // Mouse Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;

      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y,
      };

      sphereGroup.rotation.y += deltaMove.x * 0.008;
      sphereGroup.rotation.x += deltaMove.y * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Raycaster for clicking 3D nodes
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const onClick = (e) => {
      const rect = domEl.getBoundingClientRect();
      mouseVector.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVector.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseVector, camera);
      const intersects = raycaster.intersectObjects(nodes.map((n) => n.sprite));

      if (intersects.length > 0) {
        const hitSprite = intersects[0].object;
        const matched = nodes.find((n) => n.sprite === hitSprite);
        if (matched) {
          setSelectedSkill(matched.skill);
        }
      }
    };

    domEl.addEventListener('click', onClick);

    // Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (!isDragging) {
        sphereGroup.rotation.y += 0.003;
        sphereGroup.rotation.x += 0.001;
      }

      coreMesh.rotation.y += 0.01;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 350;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domEl.removeEventListener('click', onClick);
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="three-skill-sphere-card glass-card">
      <div className="sphere-header">
        <div className="sphere-title">
          <Orbit size={18} className="text-cyan" />
          <h4>3D Interactive Skill Galaxy</h4>
        </div>
        <span className="sphere-badge"><Sparkles size={12} /> Drag to Rotate &amp; Click Tags</span>
      </div>

      <div className="sphere-viewport" ref={mountRef} />

      {selectedSkill && (
        <div className="sphere-selected-banner">
          <span className="selected-label">Active Node:</span>
          <span className="selected-name" style={{ color: selectedSkill.color }}>
            {selectedSkill.name} ({selectedSkill.category})
          </span>
        </div>
      )}
    </div>
  );
}

export default ThreeDSkillSphere;
