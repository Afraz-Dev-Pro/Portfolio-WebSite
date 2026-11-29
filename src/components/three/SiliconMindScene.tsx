"use client";

import { useMemo, useRef } from "react";
import type { MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "next-themes";

type Props = { progressRef: MutableRefObject<number>; mode: "scroll" | "inspect" };

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const fragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uAccent;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    vec2 grid = abs(fract(uv * 10.0 + 0.5) - 0.5);
    float traces = 1.0 - smoothstep(0.018, 0.05, min(grid.x, grid.y));
    float pulse = 0.5 + 0.5 * sin((uv.x + uv.y) * 24.0 - uTime * 2.2);
    float border = smoothstep(0.0, 0.08, min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)));
    vec3 silicon = vec3(0.12, 0.075, 0.045);
    vec3 color = silicon + uAccent * traces * (0.12 + pulse * 0.5) * uIntensity;
    color *= 0.72 + 0.28 * border;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const range = (value: number, start: number, end: number) => clamp01((value - start) / (end - start));
const ease = (value: number) => value * value * (3 - 2 * value);

function PinField({ animated, dark }: { animated: MutableRefObject<number>; dark: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const warmMetal = useMemo(() => new THREE.Color("#D7A354"), []);
  const coolMetal = useMemo(() => new THREE.Color("#B9BDC8"), []);
  const sockets = useMemo(() => Array.from({ length: 100 }, (_, index) => new THREE.Vector3(((index % 10) - 4.5) * 0.18, -0.31, (Math.floor(index / 10) - 4.5) * 0.18)), []);
  const endpoints = useMemo(() => Array.from({ length: 100 }, (_, index) => {
    const angle = index * Math.PI * (3 - Math.sqrt(5));
    const y = 1 - (index / 99) * 2;
    const radius = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(angle) * radius * 2.55, y * 2.1, Math.sin(angle) * radius * 2.55);
  }), []);

  useFrame(() => {
    if (!mesh.current) return;
    (mesh.current.material as THREE.MeshStandardMaterial).color.lerp(dark ? coolMetal : warmMetal, 0.08);
    const spread = ease(range(animated.current, 0.48, 0.78));
    for (let index = 0; index < 100; index += 1) {
      dummy.position.copy(sockets[index]).lerp(endpoints[index], spread);
      dummy.rotation.set(0, animated.current > 0.78 ? animated.current * 0.35 + index * 0.03 : 0, 0);
      dummy.scale.setScalar(1 - spread * 0.2);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={mesh} args={[undefined, undefined, 100]}>
    <cylinderGeometry args={[0.018, 0.018, 0.22, 6]} />
    <meshStandardMaterial color="#D7A354" metalness={0.82} roughness={0.25} />
  </instancedMesh>;
}

function ProcessorLabel({ dark }: { dark: boolean }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512; canvas.height = 512;
    const context = canvas.getContext("2d");
    if (context) {
      context.fillStyle = dark ? "#A5A8B3" : "#B87333"; context.fillRect(0, 0, 512, 512);
      context.strokeStyle = dark ? "rgba(24,24,27,.55)" : "rgba(44,24,16,.42)"; context.lineWidth = 3; context.strokeRect(18, 18, 476, 476);
      context.fillStyle = dark ? "#18181B" : "#2C1810"; context.font = "600 37px 'JetBrains Mono', monospace"; context.textAlign = "center"; context.textBaseline = "middle";
      context.fillText("AFRAZ.SYS", 256, 256);
      context.font = "15px 'JetBrains Mono', monospace"; context.fillText("SYSTEMS / 01", 256, 302);
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, [dark]);
  const materials = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({ color: dark ? "#858994" : "#9C572B", metalness: 0.82, roughness: 0.32 });
    const face = new THREE.MeshStandardMaterial({ map: texture, metalness: 0.82, roughness: 0.3 });
    return [side, side, face, side, side, side];
  }, [texture, dark]);
  return <mesh material={materials} castShadow receiveShadow><boxGeometry args={[2.1, 0.26, 2.1]} /></mesh>;
}

function NetworkLink({ position, animated }: { position: [number, number, number]; animated: MutableRefObject<number> }) {
  const ref = useRef<THREE.Mesh>(null);
  const destination = useMemo(() => new THREE.Vector3(...position), [position]);
  const start = useMemo(() => destination.clone().setLength(0.85), [destination]);
  const segment = useMemo(() => destination.clone().sub(start), [destination, start]);
  const direction = useMemo(() => segment.clone().normalize(), [segment]);
  const endpoint = useMemo(() => new THREE.Vector3(), []);
  const midpoint = useMemo(() => new THREE.Vector3(), []);
  const axis = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  useFrame(() => {
    if (!ref.current) return;
    const reveal = ease(range(animated.current, 0.46, 0.72));
    endpoint.copy(start).addScaledVector(segment, reveal);
    midpoint.copy(endpoint).add(start).multiplyScalar(0.5);
    ref.current.position.copy(midpoint);
    ref.current.scale.set(1, Math.max(0.001, segment.length() * reveal), 1);
    ref.current.quaternion.setFromUnitVectors(axis, direction);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = reveal * 0.65;
  });
  return <mesh ref={ref}>
    <cylinderGeometry args={[0.006, 0.006, 1, 5, 1, true]} />
    <meshBasicMaterial color="#C17D3A" transparent opacity={0} depthWrite={false} />
  </mesh>;
}

function NetworkAnchor({ label, position, animated }: { label: string; position: [number, number, number]; animated: MutableRefObject<number> }) {
  const node = useRef<THREE.Mesh>(null);
  const caption = useRef<THREE.Sprite>(null);
  const labelTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512; canvas.height = 128;
    const context = canvas.getContext("2d");
    if (context) {
      context.fillStyle = "rgba(44,24,16,.84)"; context.fillRect(14, 22, 484, 84);
      context.strokeStyle = "rgba(193,125,58,.72)"; context.lineWidth = 2; context.strokeRect(14, 22, 484, 84);
      context.fillStyle = "#F5F0E8"; context.font = "600 34px 'JetBrains Mono', monospace"; context.textAlign = "center"; context.textBaseline = "middle"; context.fillText(label, 256, 64);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, [label]);
  useFrame(({ clock }) => {
    const reveal = ease(range(animated.current, 0.48, 0.74));
    if (node.current) { node.current.scale.setScalar(0.001 + reveal * 1.6); node.current.position.y = Math.sin(clock.elapsedTime * 1.5 + position[0]) * 0.04; }
    if (caption.current) (caption.current.material as THREE.SpriteMaterial).opacity = reveal;
  });
  return <group position={position}>
    <mesh ref={node}><icosahedronGeometry args={[0.045, 1]} /><meshStandardMaterial color="#D7A354" emissive="#C17D3A" emissiveIntensity={1.4} metalness={0.3} roughness={0.25} /></mesh>
    <sprite ref={caption} position={[0, 0.18, 0]} scale={[0.84, 0.21, 1]}><spriteMaterial map={labelTexture} transparent opacity={0} depthWrite={false} /></sprite>
  </group>;
}

function Processor({ progressRef, mode, dark }: Props & { dark: boolean }) {
  const assembly = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const die = useRef<THREE.Group>(null);
  const shader = useRef<THREE.ShaderMaterial>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const fillLight = useRef<THREE.PointLight>(null);
  const animated = useRef(0);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uIntensity: { value: 0.3 }, uAccent: { value: new THREE.Color("#C17D3A") } }), []);
  const currentAccent = useMemo(() => new THREE.Color("#C17D3A"), []);
  const warmAccent = useMemo(() => new THREE.Color("#C17D3A"), []);
  const targetAccent = useMemo(() => new THREE.Color("#818CF8"), []);
  const warmKey = useMemo(() => new THREE.Color("#FFE1AF"), []);
  const coolKey = useMemo(() => new THREE.Color("#D8D9E2"), []);
  const anchors = [
    { label: "PROJECTS", position: [2.1, 0.55, 0] as [number, number, number] },
    { label: "SKILLS", position: [-2.1, 0.5, 0] as [number, number, number] },
    { label: "CERTS", position: [0, 0.55, 2.1] as [number, number, number] },
    { label: "CONTACT", position: [0, -0.45, -2.1] as [number, number, number] },
  ];

  useFrame(({ clock }, delta) => {
    const target = clamp01(progressRef.current);
    animated.current += (target - animated.current) * (1 - Math.exp(-delta * 4.2));
    const progress = animated.current;
    const lift = ease(range(progress, 0.25, 0.48));
    const network = ease(range(progress, 0.48, 0.78));
    const coreScale = progress < 0.78 ? 1 : 1 - ease(range(progress, 0.78, 1)) * 0.65;
    if (assembly.current) { assembly.current.rotation.y = mode === "scroll" ? Math.sin(clock.elapsedTime * 0.35) * 0.04 + network * clock.elapsedTime * 0.035 : assembly.current.rotation.y; assembly.current.position.y = Math.sin(clock.elapsedTime * 0.55) * 0.035; }
    if (lid.current) { lid.current.position.y = 0.29 + lift * 2.2; lid.current.rotation.x = lift * 0.2; lid.current.rotation.z = -lift * 0.08; }
    if (die.current) die.current.scale.setScalar(coreScale);
    currentAccent.lerp(dark ? targetAccent : warmAccent, 1 - Math.exp(-delta * 4));
    keyLight.current?.color.lerp(dark ? coolKey : warmKey, 1 - Math.exp(-delta * 4));
    fillLight.current?.color.lerp(dark ? targetAccent : warmAccent, 1 - Math.exp(-delta * 4));
    if (shader.current) { shader.current.uniforms.uTime.value = clock.elapsedTime; shader.current.uniforms.uIntensity.value = 0.35 + lift * 1.1 + network * 0.7; shader.current.uniforms.uAccent.value.copy(currentAccent); }
  });

  return <>
    <ambientLight intensity={0.8} />
    <directionalLight ref={keyLight} position={[4, 6, 5]} intensity={2.1} color="#FFE1AF" />
    <pointLight ref={fillLight} position={[0, 2.8, 0]} intensity={1.2} distance={8} color="#C17D3A" />
    <group ref={assembly}>
      <group ref={die}>
        <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.66, 1.66, 1, 1]} /><shaderMaterial ref={shader} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} /></mesh>
        <mesh position={[0, -0.14, 0]}><boxGeometry args={[1.85, 0.12, 1.85]} /><meshStandardMaterial color="#24180F" metalness={0.6} roughness={0.32} /></mesh>
      </group>
      <group ref={lid} position={[0, 0.29, 0]}><ProcessorLabel dark={dark} /></group>
      <PinField animated={animated} dark={dark} />
      {anchors.map((anchor) => <group key={anchor.label}><NetworkLink position={anchor.position} animated={animated} /><NetworkAnchor {...anchor} animated={animated} /></group>)}
      <Sparkles count={50} color={dark ? "#818CF8" : "#C17D3A"} size={1.8} scale={[4.8, 3.1, 4.8]} speed={0.28} opacity={0.42} />
    </group>
    <OrbitControls enabled={mode === "inspect"} enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
  </>;
}

export default function SiliconMindScene(props: Props) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return <Canvas className="silicon-canvas" dpr={[1, 1.5]} camera={{ position: [4, 4.4, 5.6], fov: 38 }} gl={{ alpha: true, antialias: true }}>
    <Processor {...props} dark={dark} />
  </Canvas>;
}
