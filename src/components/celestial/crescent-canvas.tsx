"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import type { MutableRefObject } from "react";

type Pointer = { x: number; y: number };
type CrescentCanvasProps = {
  pointer: MutableRefObject<Pointer>;
  invalidateRef: MutableRefObject<(() => void) | null>;
  onReady: () => void;
};

function CrescentMesh({ pointer }: { pointer: MutableRefObject<Pointer> }) {
  const group = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.PointLight>(null);
  const { invalidate } = useThree();
  const geometryShape = useMemo(() => {
    const shape = new THREE.Shape();
    const outerRadius = 1.24;
    const innerRadius = 1.1;
    const innerOffset = 0.66;
    const tipX = (outerRadius ** 2 - innerRadius ** 2 + innerOffset ** 2) / (2 * innerOffset);
    const tipY = Math.sqrt(outerRadius ** 2 - tipX ** 2);
    const outerTop = Math.atan2(tipY, tipX);
    const outerBottom = Math.atan2(-tipY, tipX);
    const innerTop = Math.atan2(tipY, tipX - innerOffset);
    const innerBottom = Math.atan2(-tipY, tipX - innerOffset);

    shape.moveTo(tipX, tipY);
    shape.absarc(0, 0, outerRadius, outerTop, outerBottom, false);
    shape.absarc(innerOffset, 0, innerRadius, innerBottom, innerTop, true);
    shape.closePath();
    return shape;
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    const speed = 1 - Math.exp(-delta * 4.5);
    const targetY = pointer.current.x * 0.16;
    const targetX = -pointer.current.y * 0.12;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, speed);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, speed);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.current.x * 0.035, speed);
    if (keyLight.current) {
      keyLight.current.position.x = THREE.MathUtils.lerp(keyLight.current.position.x, pointer.current.x * 1.7, speed);
      keyLight.current.position.y = THREE.MathUtils.lerp(keyLight.current.position.y, 1.3 + pointer.current.y, speed);
    }

    const settled = Math.abs(group.current.rotation.y - targetY) < 0.002
      && Math.abs(group.current.rotation.x - targetX) < 0.002;
    if (!settled) invalidate();
  });

  const extrudeOptions = useMemo<THREE.ExtrudeGeometryOptions>(() => ({
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 48,
  }), []);

  return (
    <group ref={group} position={[-0.38, 0, 0]} scale={0.92}>
      <pointLight ref={keyLight} position={[0, 1.3, 1]} intensity={1.7} color="#ffe3a0" />
      <mesh castShadow={false} receiveShadow={false}>
        <extrudeGeometry args={[geometryShape, extrudeOptions]} />
        <meshPhysicalMaterial
          color="#d9ad59"
          metalness={0.78}
          roughness={0.24}
          clearcoat={0.7}
          clearcoatRoughness={0.2}
          emissive="#6e4816"
          emissiveIntensity={0.14}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function Scene({ pointer, invalidateRef, onReady }: CrescentCanvasProps) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    onReady();
    return () => { invalidateRef.current = null; };
  }, [invalidate, invalidateRef, onReady]);

  return (
    <>
      <ambientLight intensity={0.58} color="#d9d6ef" />
      <directionalLight position={[-3.2, 3.5, 4]} intensity={3.1} color="#fff0c7" />
      <pointLight position={[3, -2, 3]} intensity={1.4} color="#8e82b5" />
      <pointLight position={[-2, -3, 1]} intensity={0.9} color="#dfb75e" />
      <CrescentMesh pointer={pointer} />
    </>
  );
}

export default function CrescentCanvas(props: CrescentCanvasProps) {
  return (
    <Canvas
      aria-label="Dimensional champagne-gold crescent moon"
      role="img"
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 6], fov: 34, near: 0.1, far: 30 }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
