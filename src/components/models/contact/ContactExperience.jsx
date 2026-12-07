import { Bounds, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Computer from "./Computer";

const ContactExperience = ({ frameloop }) => (
    <Canvas frameloop={frameloop} camera={{ position: [3, 2, 5], fov: 40 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.75} />
        <hemisphereLight args={["#fff4df", "#694329", 1.1]} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <directionalLight position={[-4, 2, -3]} intensity={0.9} />
        <OrbitControls makeDefault enablePan={false} enableZoom={false} />
        <Suspense fallback={null}>
            <Bounds fit clip observe margin={1.25}>
                <Computer scale={0.01} />
            </Bounds>
        </Suspense>
    </Canvas>
);

export default ContactExperience;
