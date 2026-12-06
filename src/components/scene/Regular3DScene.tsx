"use client";

import { Environment, Grid, OrbitControls } from "@react-three/drei";
import { RefObject } from "react";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { DoubleSide } from "three";
import CADModel from "./CADModel";

interface Regular3DSceneProps {
    orbitControlsRef?: RefObject<OrbitControlsImpl | null>;
}

export default function Regular3DScene({
    orbitControlsRef,
}: Regular3DSceneProps) {
    return (
        <>
            <CADModel />

            {/* Environment lighting */}
            <Environment preset="sunset" background blur={0.4} />
            <ambientLight intensity={0.2} color="#ffffff" />
            <directionalLight position={[5, 5, 5]} intensity={1} />

            {/* XYZ Axis helper - red=X, green=Y, blue=Z */}
            <axesHelper args={[5]} />

            {/* Reference grid */}
            <Grid
                position={[0, 0, 0]}
                args={[10, 10]}
                cellSize={0.1}
                cellThickness={1}
                cellColor="#6f6f6f"
                sectionSize={0.5}
                sectionThickness={1.2}
                sectionColor="#a59595"
                fadeDistance={30}
                fadeStrength={1.5}
                side={DoubleSide}
            />

            {/* Orbit controls for camera */}
            <OrbitControls
                ref={orbitControlsRef}
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={0.1}
                maxDistance={30}
                makeDefault
            />
        </>
    );
}
