import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
import { ditherVertexShader, ditherFragmentShader } from "../utils/shaders";

// Create the custom material class
const DitherMaterialImpl = shaderMaterial(
  {
    uColor: new THREE.Color(1.0, 1.0, 1.0),
    uLightColor: new THREE.Color(1.0, 1.0, 1.0),
    uTime: 0,
    uPixelScale: 2.0, // Size of the "pixels"
  },
  ditherVertexShader,
  ditherFragmentShader
);

// Extend standard R3F catalog
extend({ DitherMaterial: DitherMaterialImpl });

// Type declaration for TypeScript to recognize the new material in JSX
declare module "@react-three/fiber" {
  interface ThreeElements {
    ditherMaterial: ThreeElements["shaderMaterial"] & {
      uColor?: THREE.Color | string;
      uLightColor?: THREE.Color | string;
      uTime?: number;
      uPixelScale?: number;
    };
  }
}

export { DitherMaterialImpl };
