"use client";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useRef } from "react";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import "./App.css";

function App() {
  const orbitControl = useRef<OrbitControlsImpl>(null);

  return (
    <>
      <Canvas style={{ flex: 1 }}>
        <Model />
        <OrbitControls
          ref={orbitControl}
          enablePan={true} // Allow panning (right-click drag)
          enableZoom={true} // Allow zooming (scroll)
          enableRotate={true} // Allow rotation (left-click drag)
          autoRotate={false} // Disable auto-rotation
          rotateSpeed={0.2} // Adjust rotation speed
          maxPolarAngle={(3 * Math.PI) / 6} // Prevent flipping upside down
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
      <button
        onClick={() => {
          const control = orbitControl.current;
          console.log(control?.getAzimuthalAngle(), control?.getPolarAngle());
          if (!control) return;
          control.setPolarAngle(Math.PI / 2);
          control.setAzimuthalAngle(0);
        }}
      >
        Reset
      </button>
    </>
  );
}

function Model() {
  const { scene } = useGLTF("/models/Lion.glb");

  return (
    <>
      {/* <directionalLight position={[5, 5, 5]} intensity={1} /> */}
      <ambientLight intensity={2} />
      <primitive object={scene} />
    </>
  );
}

export default App;
