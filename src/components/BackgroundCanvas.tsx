import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Theme } from '../types';

interface BackgroundCanvasProps {
  theme: Theme;
}

export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 25;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Color definitions based on theme
    const isDark = theme === 'dark';
    const primaryColor = isDark ? 0x14b8a6 : 0x0d9488; // Teal
    const secondaryColor = isDark ? 0x6366f1 : 0x4f46e5; // Indigo
    const accentColor = isDark ? 0xf59e0b : 0xd97706; // Amber
    const fogColor = isDark ? 0x020617 : 0xf8fafc;

    scene.fog = new THREE.FogExp2(fogColor, 0.025);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.6 : 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(primaryColor, isDark ? 3 : 2, 50);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(secondaryColor, isDark ? 3 : 2, 50);
    pointLight2.position.set(-10, -10, 5);
    scene.add(pointLight2);

    // Group for floating 3D elements
    const group = new THREE.Group();
    scene.add(group);

    // 1. Floating 3D Cubes (CPUs / Hardware Chips)
    const floatingItems: Array<{
      mesh: THREE.Object3D;
      rotSpeedX: number;
      rotSpeedY: number;
      rotSpeedZ: number;
      initialY: number;
      floatSpeed: number;
    }> = [];

    // Chip Geometry
    const boxGeo = new THREE.BoxGeometry(2, 2, 0.4);
    const boxMat = new THREE.MeshStandardMaterial({
      color: primaryColor,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: false,
      transparent: true,
      opacity: isDark ? 0.65 : 0.45,
    });
    const boxWireMat = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.8 : 0.5,
    });

    for (let i = 0; i < 18; i++) {
      const chipGroup = new THREE.Group();

      const chipMesh = new THREE.Mesh(boxGeo, boxMat);
      const wireMesh = new THREE.Mesh(boxGeo, boxWireMat);
      wireMesh.scale.set(1.02, 1.02, 1.02);

      chipGroup.add(chipMesh);
      chipGroup.add(wireMesh);

      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 30;
      const z = (Math.random() - 0.5) * 20 - 5;

      chipGroup.position.set(x, y, z);
      const scale = 0.6 + Math.random() * 0.8;
      chipGroup.scale.set(scale, scale, scale);

      group.add(chipGroup);

      floatingItems.push({
        mesh: chipGroup,
        rotSpeedX: (Math.random() - 0.5) * 0.015,
        rotSpeedY: (Math.random() - 0.5) * 0.015,
        rotSpeedZ: (Math.random() - 0.5) * 0.008,
        initialY: y,
        floatSpeed: 0.8 + Math.random() * 1.2,
      });
    }

    // 2. 3D Wireframe Icosahedrons (Data Nodes)
    const icoGeo = new THREE.IcosahedronGeometry(1.5, 0);
    const icoMat = new THREE.MeshStandardMaterial({
      color: secondaryColor,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.7 : 0.4,
    });

    for (let i = 0; i < 10; i++) {
      const icoMesh = new THREE.Mesh(icoGeo, icoMat);
      const x = (Math.random() - 0.5) * 45;
      const y = (Math.random() - 0.5) * 35;
      const z = (Math.random() - 0.5) * 25 - 5;

      icoMesh.position.set(x, y, z);
      group.add(icoMesh);

      floatingItems.push({
        mesh: icoMesh,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02,
        rotSpeedZ: (Math.random() - 0.5) * 0.01,
        initialY: y,
        floatSpeed: 0.5 + Math.random() * 1.0,
      });
    }

    // 3. Floating 3D Torus Rings (Cooling Fan / Ring Accents)
    const torusGeo = new THREE.TorusGeometry(1.8, 0.1, 12, 32);
    const torusMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.6 : 0.35,
    });

    for (let i = 0; i < 6; i++) {
      const torusMesh = new THREE.Mesh(torusGeo, torusMat);
      const x = (Math.random() - 0.5) * 35;
      const y = (Math.random() - 0.5) * 25;
      const z = (Math.random() - 0.5) * 15;

      torusMesh.position.set(x, y, z);
      group.add(torusMesh);

      floatingItems.push({
        mesh: torusMesh,
        rotSpeedX: (Math.random() - 0.5) * 0.025,
        rotSpeedY: (Math.random() - 0.5) * 0.025,
        rotSpeedZ: (Math.random() - 0.5) * 0.02,
        initialY: y,
        floatSpeed: 0.7 + Math.random(),
      });
    }

    // 4. Interactive Particle Constellation Cloud
    const particleCount = 220;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(primaryColor);
    const color2 = new THREE.Color(secondaryColor);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 45;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const mixRatio = Math.random();
      const mixedColor = color1.clone().lerp(color2, mixRatio);
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.25,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.75 : 0.5,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Mouse Interaction setup
    const mouse = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp mouse coordinates for camera rotation parallax
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x = mouse.x * 3;
      camera.position.y = mouse.y * 3;
      camera.lookAt(scene.position);

      if (!reduceMotion) {
        // Rotate particle system slowly
        particleSystem.rotation.y = elapsedTime * 0.02;
        particleSystem.rotation.x = elapsedTime * 0.01;

        // Animate individual 3D floating items
        floatingItems.forEach((item) => {
          item.mesh.rotation.x += item.rotSpeedX;
          item.mesh.rotation.y += item.rotSpeedY;
          item.mesh.rotation.z += item.rotSpeedZ;

          // Gentle sine-wave vertical float
          item.mesh.position.y =
            item.initialY + Math.sin(elapsedTime * item.floatSpeed) * 0.6;
        });

        // Subtle pulsing lighting
        pointLight1.intensity = (isDark ? 3 : 2) + Math.sin(elapsedTime * 2) * 0.5;
        pointLight2.intensity = (isDark ? 3 : 2) + Math.cos(elapsedTime * 2) * 0.5;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Clean up WebGL resources
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      boxGeo.dispose();
      boxMat.dispose();
      boxWireMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-80 dark:opacity-90 transition-opacity duration-700 overflow-hidden"
      id="bg3DCanvas"
    />
  );
};
