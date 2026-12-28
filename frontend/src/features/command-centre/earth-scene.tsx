"use client";

import { OrbitControls } from "@react-three/drei/core/OrbitControls";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { AdditiveBlending, BackSide, DoubleSide, MathUtils, SRGBColorSpace, TextureLoader, Vector3, type Group } from "three";
import { earthTargets, type EarthSceneProps, type EarthTarget } from "./earth-targets";

function coordinates(target: EarthTarget, distance: number) {
  const { lat, lon } = earthTargets[target];
  const latitude = MathUtils.degToRad(lat), longitude = MathUtils.degToRad(lon);
  return new Vector3(
    Math.cos(latitude) * Math.cos(longitude),
    Math.sin(latitude),
    -Math.cos(latitude) * Math.sin(longitude),
  ).multiplyScalar(distance);
}

const initialEye = coordinates("global", earthTargets.global.distance).toArray();

function Globe({ target, revision, active, paused, interactive, onReady, onFailure }: EarthSceneProps) {
  const { camera, gl, invalidate } = useThree();
  const texture = useLoader(TextureLoader, "/images/geography/earth-texture.svg");
  const orbits = useRef<Group>(null);
  const travelling = useRef(true);
  const eye = useMemo(() => coordinates(target, earthTargets[target].distance), [target]);
  const marker = useMemo(() => coordinates(target, 1.014), [target]);

  useEffect(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    invalidate();
    onReady();
    return () => texture.dispose();
  }, [invalidate, onReady, texture]);

  useEffect(() => {
    function handleLoss(event: Event) {
      event.preventDefault();
      onFailure();
    }
    gl.domElement.addEventListener("webglcontextlost", handleLoss);
    return () => gl.domElement.removeEventListener("webglcontextlost", handleLoss);
  }, [gl, onFailure]);

  useEffect(() => {
    travelling.current = true;
    invalidate();
  }, [eye, revision, invalidate]);

  useFrame((_, delta) => {
    if (!active) return;
    if (travelling.current) {
      const alpha = paused ? 1 : 1 - Math.exp(-Math.min(delta, 0.06) * 5);
      camera.position.lerp(eye, alpha);
      camera.lookAt(0, 0, 0);
      travelling.current = camera.position.distanceTo(eye) > 0.008;
      if (travelling.current) invalidate();
    }
    if (!paused && orbits.current) orbits.current.rotation.y += Math.min(delta, 0.08) * 0.16;
  });

  return <>
    <mesh>
      <sphereGeometry args={[1, 60, 40]} />
      <meshBasicMaterial map={texture} />
    </mesh>
    <mesh scale={1.035}>
      <sphereGeometry args={[1, 48, 28]} />
      <meshBasicMaterial color="#2584a4" side={BackSide} transparent opacity={0.27} blending={AdditiveBlending} depthWrite={false} />
    </mesh>
    <group ref={orbits} rotation={[0.34, 0, 0.25]}>
      {[1.16, 1.28].map((radius, index) => <group key={radius} rotation={[0.98 + index * 0.24, 0, 0.2 - index * 0.35]}>
        <mesh>
          <ringGeometry args={[radius, radius + 0.0035, 96]} />
          <meshBasicMaterial color={index ? "#396978" : "#56bdb7"} transparent opacity={0.57} side={DoubleSide} depthWrite={false} />
        </mesh>
        {[0.1, 2.2, 4.6].map((angle) => <mesh key={angle} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
          <sphereGeometry args={[0.015, 8, 6]} />
          <meshBasicMaterial color="#9fffd7" />
        </mesh>)}
      </group>)}
    </group>
    {target !== "global" && <mesh position={marker}>
      <sphereGeometry args={[target === "india" ? 0.031 : 0.024, 16, 10]} />
      <meshBasicMaterial color="#a2ffd7" />
    </mesh>}
    <OrbitControls
      enabled={interactive && active}
      enablePan={false}
      enableZoom={false}
      enableDamping={!paused}
      autoRotate={interactive && active && !paused}
      autoRotateSpeed={target === "global" ? 3.8 : .14}
      rotateSpeed={0.6}
    />
  </>;
}

export default function EarthScene(props: EarthSceneProps) {
  return <Canvas
    dpr={[1, 1.5]}
    camera={{ position: initialEye, fov: 43, near: 0.1, far: 18 }}
    gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    frameloop={!props.active ? "never" : props.paused ? "demand" : "always"}
  >
    <Suspense fallback={null}><Globe {...props} /></Suspense>
  </Canvas>;
}
