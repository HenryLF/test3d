"use client";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import "./App.css";
import dots from "/dots.svg";

function App() {
  const orbitControl = useRef<OrbitControlsImpl>(null);

  return (
    <main>
      <Canvas>
        <Suspense fallback={<Loader />}>
          <Model />
        </Suspense>
        <OrbitControls
          ref={orbitControl}
          enablePan={true} // Allow panning (right-click drag)
          enableZoom={true} // Allow zooming (scroll)
          enableRotate={true} // Allow rotation (left-click drag)
          autoRotate={false} // Disable auto-rotation
          rotateSpeed={0.8} // Adjust rotation speed
          maxPolarAngle={(3 * Math.PI) / 6} // Prevent flipping upside down
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
      <button
        onClick={() => {
          const control = orbitControl.current;
          if (!control) return;
          control.reset();
        }}
      >
        Reset
      </button>
    </main>
  );
}

function Loader() {
  return (
    <Html center wrapperClass="size-full">
      <div
        style={{
          padding: "20px",
          background: "rgba(0, 0, 0, 0.8)",
          borderRadius: "10px",
          color: "white",
          fontSize: "18px",
          width: "100%",
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        <span>Loading 3D Model</span>
        <img src={dots} style={{ marginLeft: 5, alignSelf: "flex-end" }} />
      </div>
    </Html>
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

useGLTF.preload("/Lion.glb");

export default App;
