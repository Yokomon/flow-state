import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "next-themes";
import "./DitherMaterial";
import { Page, Product } from "../types";

// Animation helper
function lerp(start: number, end: number, t: number) {
  return start * (1 - t) + end * t;
}

/**
 * Standalone Bottle Model for the Grid Cards
 */
export const MiniBottle = ({
  color,
  shape,
}: {
  color: string;
  shape?: "standard" | "tall" | "wide";
}) => {
  const meshRef = useRef<THREE.Group>(null);

  const radius = shape === "wide" ? 1.0 : shape === "tall" ? 0.7 : 0.8;
  const widthScale = radius / 0.8;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={meshRef} scale={0.8}>
      <mesh position={[0, 0, 0]} scale={[widthScale, 1, widthScale]}>
        <cylinderGeometry args={[0.8, 0.8, 3.5, 32]} />
        <meshStandardMaterial
          color={color}
          metalness={0.6}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
      <group position={[0, 1.75 + 0.15, 0]}>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.5, 32]} />
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
          <meshStandardMaterial
            color="#050505"
            roughness={0.1}
            metalness={0.1}
          />
        </mesh>
      </group>
      <mesh position={[0, 0.5, 0]} scale={[widthScale, 1, widthScale]}>
        <torusGeometry args={[0.82, 0.05, 16, 100]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </group>
  );
};

export const TransitionBottle = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.02;
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 2) * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef} scale={1}>
      <mesh>
        <cylinderGeometry args={[0.8, 0.8, 3.5, 32]} />
        <meshStandardMaterial
          color="#F5F5F5"
          metalness={0.3}
          roughness={0.2}
          envMapIntensity={1.5}
        />
      </mesh>
      <group position={[0, 1.9, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.5, 32]} />
          <meshStandardMaterial color="#333" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
      <mesh position={[0, 0.5, 0]}>
        <torusGeometry args={[0.82, 0.03, 16, 100]} />
        <meshBasicMaterial color="#111" />
      </mesh>
    </group>
  );
};

interface BottleProps {
  activePage: Page;
  colorMode: "orange" | "black";
  previewProduct: Product | null;
  onClick: () => void;
  theme: string | undefined;
}

const Bottle = ({
  activePage,
  colorMode,
  previewProduct,
  onClick,
  theme,
}: BottleProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const targetRadius =
    previewProduct?.shape === "wide"
      ? 1.0
      : previewProduct?.shape === "tall"
      ? 0.7
      : 0.8;
  const targetHeight = previewProduct?.shape === "tall" ? 4.0 : 3.5;
  const bodyMeshRef = useRef<THREE.Mesh>(null);

  const targetColor = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    let targetHex = colorMode === "orange" ? "#FF4500" : "#1a1a1a";
    if (theme === "light" && colorMode === "black") targetHex = "#222222";

    if (previewProduct) {
      targetHex = previewProduct.color;
    }
    targetColor.set(targetHex);

    if (groupRef.current) {
      let floatY = Math.sin(t * 0.5) * 0.1;
      let rotY = t * 0.3;

      if (activePage === "shop") {
        rotY = t * 0.5;
        if (previewProduct) {
          rotY = Math.sin(t * 0.5) * 0.2;
          floatY = Math.sin(t) * 0.1;
        }
      } else if (activePage === "science") {
        floatY = 0;
        rotY = Math.sin(t * 0.2) * 0.5;
      }

      groupRef.current.position.y = lerp(
        groupRef.current.position.y,
        floatY,
        0.05
      );
      groupRef.current.rotation.y = lerp(
        groupRef.current.rotation.y,
        rotY,
        0.05
      );

      let targetRotZ = 0;
      if (activePage === "science") targetRotZ = -Math.PI / 4;
      else if (previewProduct) targetRotZ = 0.1;

      groupRef.current.rotation.z = lerp(
        groupRef.current.rotation.z,
        targetRotZ,
        0.05
      );
    }

    if (bodyMeshRef.current) {
      const currentScaleX = bodyMeshRef.current.scale.x;
      const currentScaleY = bodyMeshRef.current.scale.y;

      const scaleX = targetRadius / 0.8;
      const scaleY = targetHeight / 3.5;

      bodyMeshRef.current.scale.x = lerp(currentScaleX, scaleX, 0.1);
      bodyMeshRef.current.scale.z = lerp(currentScaleX, scaleX, 0.1);
      bodyMeshRef.current.scale.y = lerp(currentScaleY, scaleY, 0.1);
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uColor.value.lerp(targetColor, 0.1);

      const targetPixel = activePage === "shop" && previewProduct ? 2.0 : 3.0;
      materialRef.current.uniforms.uPixelScale.value = lerp(
        materialRef.current.uniforms.uPixelScale.value,
        targetPixel,
        0.05
      );

      const lightColor =
        theme === "dark"
          ? new THREE.Color(1, 1, 1)
          : new THREE.Color(0.9, 0.9, 0.9);
      materialRef.current.uniforms.uLightColor.value.lerp(lightColor, 0.1);
    }
  });

  const isScience = activePage === "science";

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "auto")}
    >
      <mesh position={[0, 0, 0]} ref={bodyMeshRef}>
        <cylinderGeometry args={[0.8, 0.8, 3.5, 32]} />
        {isScience ? (
          <meshStandardMaterial
            color={theme === "dark" ? "#000000" : "#ffffff"}
            emissive="#FF4500"
            emissiveIntensity={2}
            wireframe={true}
            transparent
            opacity={0.3}
          />
        ) : (
          <ditherMaterial
            ref={materialRef}
            uColor={new THREE.Color("#FF4500")}
            uPixelScale={3.0}
          />
        )}
      </mesh>

      <group position={[0, targetHeight / 2 + 0.15, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.3, targetRadius, 0.3, 32]} />
          <meshStandardMaterial
            color={isScience ? "#111" : "#222"}
            wireframe={isScience}
          />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.5, 32]} />
          <meshStandardMaterial
            color="#111"
            metalness={0.8}
            roughness={0.2}
            wireframe={isScience}
          />
        </mesh>
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
          <meshStandardMaterial
            color="#050505"
            roughness={0.1}
            metalness={0.1}
            wireframe={isScience}
          />
        </mesh>
      </group>

      <mesh
        position={[0, 0.5, 0]}
        scale={[targetRadius / 0.8, 1, targetRadius / 0.8]}
      >
        <torusGeometry args={[0.82, 0.05, 16, 100]} />
        <meshBasicMaterial color="#000" wireframe={isScience} />
      </mesh>
    </group>
  );
};

const Bubbles = ({
  activePage,
  theme,
}: {
  activePage: Page;
  theme: string | undefined;
}) => {
  const count = activePage === "science" ? 300 : 100;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 300; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 5 - 2;
      const speed = 0.02 + Math.random() * 0.05;
      const scale = Math.random();
      temp.push({ x, y, z, speed, scale, initialY: y });
    }
    return temp;
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;

    particles.forEach((particle, i) => {
      if (i >= count) {
        dummy.position.set(0, -100, 0);
        dummy.updateMatrix();
        meshRef.current!.setMatrixAt(i, dummy.matrix);
        return;
      }

      particle.y += particle.speed * (activePage === "home" ? 1 : 0.2);
      if (particle.y > 6) particle.y = -6;

      dummy.position.set(particle.x, particle.y, particle.z);
      const s = particle.scale * 0.05;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();

      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, 300]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial
        color={theme === "dark" ? "#FF8C00" : "#FF4500"}
        transparent
        opacity={theme === "dark" ? 0.4 : 0.6}
        wireframe={activePage === "science"}
      />
    </instancedMesh>
  );
};

const CameraController = ({
  activePage,
  previewProduct,
}: {
  activePage: Page;
  previewProduct: boolean;
}) => {
  const { camera } = useThree();

  useFrame((state) => {
    const t = 0.04;
    let targetPos = new THREE.Vector3(0, 0, 8);

    switch (activePage) {
      case "home":
        targetPos.set(0, 0, 8.5);
        break;
      case "shop":
        if (previewProduct) {
          targetPos.set(3, 0.5, 5);
        } else {
          targetPos.set(2, 0, 7);
        }
        break;
      case "science":
        targetPos.set(0, 0, 4.5);
        break;
      case "story":
        targetPos.set(-3, 0, 7);
        break;
      case "team":
        targetPos.set(0, -1, 9);
        break;
    }

    camera.position.lerp(targetPos, t);
    camera.lookAt(0, 0, 0);
  });

  return null;
};

interface SceneProps {
  activePage: Page;
  colorMode: "orange" | "black";
  previewProduct: Product | null;
  toggleColor: () => void;
}

const Scene: React.FC<SceneProps> = ({
  activePage,
  colorMode,
  previewProduct,
  toggleColor,
}) => {
  const { theme } = useTheme();

  return (
    <div
      className={`absolute inset-0 z-0 ${
        theme === "dark" ? "bg-brand-black" : "bg-brand-light"
      }`}
    >
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 8.5], fov: 35 }}>
        <color
          attach="background"
          args={[theme === "dark" ? "#050505" : "#f4f4f5"]}
        />
        <CameraController
          activePage={activePage}
          previewProduct={!!previewProduct}
        />

        <ambientLight intensity={theme === "dark" ? 0.8 : 0.6} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={theme === "dark" ? 2 : 1.5}
          color="#ffffff"
        />
        <directionalLight
          position={[-5, 0, 5]}
          intensity={1}
          color={
            colorMode === "orange"
              ? "#FF4500"
              : theme === "dark"
              ? "#ffffff"
              : "#333333"
          }
        />

        {activePage === "science" && (
          <pointLight
            position={[0, 0, 2]}
            intensity={1}
            color="#FF4500"
            distance={5}
          />
        )}

        <Bottle
          activePage={activePage}
          colorMode={colorMode}
          previewProduct={previewProduct}
          onClick={toggleColor}
          theme={theme}
        />
        <Bubbles activePage={activePage} theme={theme} />

        <ContactShadows
          resolution={512}
          scale={10}
          blur={2}
          opacity={0.5}
          far={10}
          color={
            colorMode === "orange"
              ? "#FF4500"
              : theme === "dark"
              ? "#ffffff"
              : "#000000"
          }
        />
      </Canvas>
    </div>
  );
};

export default Scene;
