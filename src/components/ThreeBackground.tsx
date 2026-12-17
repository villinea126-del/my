import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Particle {
  mesh: THREE.Mesh;
  speed: number;
  floatSpeed: number;
  rotationSpeed: number;
  floatOffset: number;
}

export const ThreeBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const starsRef = useRef<THREE.BufferGeometry | null>(null);
  const moonRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    // Create starfield
    const starCount = 400;
    const positions = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const twinkleSpeeds = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      sizes[i] = Math.random() * 2 + 0.5;
      twinkleSpeeds[i] = Math.random() * 0.02 + 0.01;
    }

    starsRef.current = new THREE.BufferGeometry();
    starsRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starsRef.current.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    starsRef.current.setAttribute('twinkleSpeed', new THREE.BufferAttribute(twinkleSpeeds, 1));

    // Create floating hearts and rose petals
    const heartCount = 15;
    const petalCount = 20;
    const newParticles: Particle[] = [];

    const heartColor = new THREE.Color(0xff4d6d);
    const petalColor = new THREE.Color(0xffc8dd);

    for (let i = 0; i < heartCount; i++) {
      const geometry = new THREE.IcosahedronGeometry(0.8, 0);
      const material = new THREE.MeshBasicMaterial({
        color: heartColor,
        transparent: true,
        opacity: 0.6,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 80
      );
      newParticles.push({
        mesh,
        speed: Math.random() * 0.02 + 0.01,
        floatSpeed: Math.random() * 0.015 + 0.008,
        rotationSpeed: Math.random() * 0.01 + 0.005,
        floatOffset: Math.random() * Math.PI * 2,
      });
    }

    for (let i = 0; i < petalCount; i++) {
      const geometry = new THREE.ConeGeometry(0.5, 1, 4);
      geometry.rotateX(Math.PI / 2);
      const material = new THREE.MeshBasicMaterial({
        color: petalColor,
        transparent: true,
        opacity: 0.5,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        (Math.random() - 0.5) * 140,
        (Math.random() - 0.5) * 140,
        (Math.random() - 0.5) * 100
      );
      mesh.rotation.z = Math.random() * Math.PI * 2;
      newParticles.push({
        mesh,
        speed: Math.random() * 0.025 + 0.01,
        floatSpeed: Math.random() * 0.012 + 0.006,
        rotationSpeed: Math.random() * 0.02 + 0.01,
        floatOffset: Math.random() * Math.PI * 2,
      });
    }

    setParticles(newParticles);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 60], fov: 45 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
      shadows
    >
      <ambientLight intensity={0.3} color="#e0e7ff" />
      <pointLight position={[20, 30, 20]} intensity={0.8} color="#ffb7ce" />
      <pointLight position={[-20, -20, 20]} intensity={0.5} color="#b76e79" />

      {/* Moon */}
      <mesh ref={moonRef} position={[40, 50, 30]}>
        <sphereGeometry args={[12, 32, 32]} />
        <meshBasicMaterial color="#e0e7ff" />
      </mesh>
      <pointLight position={[40, 50, 30]} intensity={0.4} color="#e0e7ff" distance={100} />

      {/* Starfield */}
      <points ref={starsRef} material={new THREE.PointsMaterial({ color: '#ffffff', size: 0.8, transparent: true, opacity: 0.8, sizeAttenuation: true })} />

      {/* Floating particles (hearts and petals) */}
      {particles.map((p, i) => (
        <primitive object={p.mesh} key={i} />
      ))}
    </Canvas>
  );
};

export const StarryBackground = () => {
  const starRef = useRef<THREE.Points | null>(null);

  useEffect(() => {
    const count = 500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 300;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 300;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 150;
      sizes[i] = Math.random() * 3;
      opacities[i] = Math.random();
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
      },
      vertexShader: `
        attribute float size;
        attribute float opacity;
        varying float vOpacity;
        void main() {
          vOpacity = opacity;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float time;
        varying float vOpacity;
        void main() {
          float twinkle = 0.5 + 0.5 * sin(time * 2.0 + vOpacity * 10.0);
          float alpha = vOpacity * (0.4 + 0.6 * twinkle);
          if (gl_PointCoord.x > 0.5) {
            discard;
          }
          gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
        }
      `,
      transparent: true,
    });

    starRef.current = new THREE.Points(geometry, material);

    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, []);

  useFrame((state) => {
    if (starRef.current) {
      const material = starRef.current.material as THREE.ShaderMaterial;
      material.uniforms.time.value = state.clock.getElapsedTime();
      starRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <canvas
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
};
