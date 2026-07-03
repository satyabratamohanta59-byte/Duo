"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 2600;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  attribute float aScale;
  attribute float aSpeed;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // slow organic drift
    pos.y += sin(uTime * aSpeed + pos.x * 0.6) * 0.35;
    pos.x += cos(uTime * aSpeed * 0.8 + pos.y * 0.5) * 0.25;

    // mouse repulsion — particles lean away from the pointer
    vec2 toMouse = pos.xy - uMouse * vec2(6.0, 3.5);
    float dist = length(toMouse);
    float force = smoothstep(2.2, 0.0, dist);
    pos.xy += normalize(toMouse + 0.0001) * force * 0.9;

    // scroll pushes the field deeper
    pos.z -= uScroll * 2.0;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * (26.0 / -mv.z);
    vAlpha = smoothstep(14.0, 4.0, -mv.z) * (0.4 + force * 0.6);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, d);
    vec3 color = mix(uColorA, uColorB, gl_PointCoord.y);
    gl_FragColor = vec4(color, glow * vAlpha);
  }
`;

function Points() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  const { positions, scales, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const scales = new Float32Array(COUNT);
    const speeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
      scales[i] = 0.5 + Math.random() * 1.6;
      speeds[i] = 0.2 + Math.random() * 0.6;
    }
    return { positions, scales, speeds };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uColorA: { value: new THREE.Color("#4d7cff") },
      uColorB: { value: new THREE.Color("#8b5cf6") },
    }),
    []
  );

  useFrame((state) => {
    const mat = matRef.current;
    if (!mat) return;
    mouse.current.set(state.pointer.x, state.pointer.y);
    smoothMouse.current.lerp(mouse.current, 0.045);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uMouse.value.copy(smoothMouse.current);
    mat.uniforms.uScroll.value =
      window.scrollY / Math.max(window.innerHeight, 1);
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleField() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Points />
    </Canvas>
  );
}
