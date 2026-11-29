import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Pointer position shared from the hero (-1..1), read every frame without re-rendering. */
export interface PointerRef {
  x: number;
  y: number;
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      env.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);
  return null;
}

function useHangerGeometry() {
  return useMemo(() => {
    const V = (x: number, y: number) => new THREE.Vector3(x, y, 0);
    // Body: apex → sloped shoulders → rounded tips → bottom bar (closed loop)
    const body = new THREE.CatmullRomCurve3(
      [
        V(0, 0.9), V(-0.48, 0.63), V(-1.02, 0.28), V(-1.46, 0.0), V(-1.5, -0.1),
        V(-1.36, -0.16), V(-0.7, -0.165), V(0, -0.165), V(0.7, -0.165), V(1.36, -0.16),
        V(1.5, -0.1), V(1.46, 0.0), V(1.02, 0.28), V(0.48, 0.63),
      ],
      true,
      "centripetal",
    );
    // Hook: neck rising from the apex, curling over and down
    const hookPts: THREE.Vector3[] = [V(0, 0.9), V(0, 1.06), V(-0.01, 1.18)];
    const c = { x: 0.0, y: 1.44 }, r = 0.24;
    for (let a = -95; a <= 205; a += 15) {
      const t = (a * Math.PI) / 180;
      hookPts.push(V(c.x + r * Math.cos(t), c.y + r * Math.sin(t)));
    }
    const hook = new THREE.CatmullRomCurve3(hookPts, false, "centripetal");
    return {
      body: new THREE.TubeGeometry(body, 420, 0.042, 20, true),
      hook: new THREE.TubeGeometry(hook, 160, 0.036, 16, false),
    };
  }, []);
}

function Hanger({ pointer }: { pointer: React.MutableRefObject<PointerRef> }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const orb1 = useRef<THREE.Mesh>(null);
  const orb2 = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const { viewport } = useThree();
  const { body, hook } = useHangerGeometry();

  const gold = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#C6A46A", metalness: 1, roughness: 0.24, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 2.4, emissive: "#3a2a10", emissiveIntensity: 0.25 }),
    [],
  );
  const obsidian = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#2a2a2a", metalness: 1, roughness: 0.08, clearcoat: 1, envMapIntensity: 2.2 }), []);
  const thin = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C6A46A", metalness: 1, roughness: 0.35, transparent: true, opacity: 0.55 }), []);

  const wide = viewport.width > 7;
  const baseX = wide ? viewport.width * 0.1 : viewport.width * 0.2;
  const baseY = wide ? -0.05 : viewport.height * 0.22;
  const scale = wide ? 0.86 : 0.5;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = group.current, s = spin.current;
    if (!g || !s) return;
    const scrollP = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    const p = pointer.current;
    // Slow turn + float
    s.rotation.y += delta * 0.32;
    s.rotation.z = Math.sin(t * 0.6) * 0.06;
    // Pointer parallax (eased)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -p.y * 0.25 + scrollP * 0.6, 3, delta);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, p.x * 0.35, 3, delta);
    // Depth on scroll: lifts up and recedes into the scene
    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + p.x * 0.18, 2.5, delta);
    g.position.y = THREE.MathUtils.damp(g.position.y, baseY + Math.sin(t * 0.9) * 0.08 - p.y * 0.12 + scrollP * 1.6, 3, delta);
    g.position.z = THREE.MathUtils.damp(g.position.z, -scrollP * 2.6, 3, delta);
    if (ring.current) {
      ring.current.rotation.x = 1.2 + Math.sin(t * 0.3) * 0.1;
      ring.current.rotation.z = t * 0.12;
    }
    if (orb1.current) orb1.current.position.set(-1.9 + Math.sin(t * 0.7) * 0.1, -0.9 + Math.cos(t * 0.8) * 0.12, 0.5);
    if (orb2.current) orb2.current.position.set(1.85 + Math.cos(t * 0.5) * 0.12, 1.5 + Math.sin(t * 0.6) * 0.1, -0.6);
    // Animated light orbiting for moving highlights
    if (light.current) light.current.position.set(Math.cos(t * 0.45) * 4, 2 + Math.sin(t * 0.3), Math.sin(t * 0.45) * 4);
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight position={[3, 5, 4]} angle={0.6} penumbra={0.9} intensity={180} color="#ffe2b3" />
      <directionalLight position={[-4, 2, -3]} intensity={2.2} color="#C6A46A" />
      <pointLight ref={light} intensity={45} distance={14} color="#fff3dc" />
      <group ref={group} position={[baseX, baseY, 0]} scale={scale}>
        <group ref={spin}>
          <mesh geometry={body} material={gold} />
          <mesh geometry={hook} material={gold} />
        </group>
        <mesh ref={ring} material={thin} position={[0, 0.3, -0.8]}>
          <torusGeometry args={[2.15, 0.006, 8, 180]} />
        </mesh>
        <mesh ref={orb1} material={obsidian}>
          <sphereGeometry args={[0.12, 40, 40]} />
        </mesh>
        <mesh ref={orb2} material={gold}>
          <sphereGeometry args={[0.07, 32, 32]} />
        </mesh>
      </group>
    </>
  );
}

export default function HangerScene({ pointer, active }: { pointer: React.MutableRefObject<PointerRef>; active: boolean }) {
  const [ready, setReady] = useState(false);
  return (
    <Canvas
      className="!absolute inset-0"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.2], fov: 35 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.25;
        setReady(true);
      }}
      style={{ opacity: ready ? 1 : 0, transition: "opacity 1.6s cubic-bezier(.22,1,.36,1)" }}
      aria-hidden="true"
    >
      <Environment />
      <Hanger pointer={pointer} />
    </Canvas>
  );
}
