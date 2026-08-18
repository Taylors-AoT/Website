import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const sceneCards = [
  { src: '/excobod/scene/EXCOBOD-Group.webp', aspect: 1000 / 563, group: true },
  { src: '/excobod/scene/Eileen.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Pearly.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Raph.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/XinYuan.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Janani.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Minn.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Tiff.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Yusri.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Hayley.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Jeevi.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/KiHurn.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Raina.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/YingTong.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/DZ.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Lee.webp', aspect: 562 / 1000 },
  { src: '/excobod/scene/Reo.webp', aspect: 562 / 1000 },
] as const;

const Background: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
    camera.position.set(0, 0.15, 12.6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const carousel = new THREE.Group();
    carousel.rotation.x = -0.07;
    scene.add(carousel);

    const textureLoader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const cardGroups: THREE.Group[] = [];
    const radius = 5.3;

    sceneCards.forEach((card, index) => {
      const angle = (index / sceneCards.length) * Math.PI * 2;
      const isGroupPhoto = 'group' in card;
      const row = isGroupPhoto ? 0 : ((index - 1) % 3) - 1;
      const height = isGroupPhoto ? 1.95 : 2.2;
      const width = height * card.aspect;

      const cardGroup = new THREE.Group();
      cardGroup.position.set(
        Math.sin(angle) * radius,
        row * 1.52,
        Math.cos(angle) * radius,
      );
      cardGroup.rotation.y = angle;
      cardGroup.userData.baseY = cardGroup.position.y;

      const frameGeometry = new THREE.BoxGeometry(width + 0.12, height + 0.12, 0.12);
      const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0x111827,
        metalness: 0.72,
        roughness: 0.28,
        emissive: 0x082f49,
        emissiveIntensity: 0.45,
      });
      const frame = new THREE.Mesh(frameGeometry, frameMaterial);
      cardGroup.add(frame);

      const texture = textureLoader.load(card.src);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      textures.push(texture);

      const imageGeometry = new THREE.PlaneGeometry(width, height);
      const imageMaterial = new THREE.MeshBasicMaterial({
        map: texture,
        toneMapped: false,
      });
      const image = new THREE.Mesh(imageGeometry, imageMaterial);
      image.position.z = 0.067;
      cardGroup.add(image);

      geometries.push(frameGeometry, imageGeometry);
      materials.push(frameMaterial, imageMaterial);
      cardGroups.push(cardGroup);
      carousel.add(cardGroup);
    });

    const ambientLight = new THREE.AmbientLight(0x9bdcff, 1.2);
    const keyLight = new THREE.PointLight(0x22d3ee, 34, 20);
    keyLight.position.set(1, 4, 6);
    const rimLight = new THREE.PointLight(0x6366f1, 28, 18);
    rimLight.position.set(-5, -2, -3);
    scene.add(ambientLight, keyLight, rimLight);

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      const isMobile = clientWidth < 640;
      camera.aspect = clientWidth / Math.max(clientHeight, 1);
      camera.fov = isMobile ? 51 : 44;
      camera.position.z = isMobile ? 15.2 : 12.6;
      carousel.scale.setScalar(isMobile ? 0.95 : 1);
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.35 : 1.75));
    };

    resize();
    window.addEventListener('resize', resize);

    const startTime = performance.now();
    let frameId = 0;
    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      carousel.rotation.y = elapsed * 0.085;
      carousel.rotation.z = Math.sin(elapsed * 0.16) * 0.018;

      cardGroups.forEach((card, index) => {
        card.position.y = card.userData.baseY + Math.sin(elapsed * 0.55 + index * 0.9) * 0.13;
      });

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      textures.forEach((texture) => texture.dispose());
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#172554_0%,#07111f_42%,#020617_78%)]" />
      <div ref={containerRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_12%,rgba(2,6,23,0.28)_58%,rgba(2,6,23,0.88)_100%)]" />
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
};

export default Background;
