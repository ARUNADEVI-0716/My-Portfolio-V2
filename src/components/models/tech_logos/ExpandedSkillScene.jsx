import { Center, Float, Resize, useGLTF } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { DoubleSide, Vector3, Quaternion } from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { concepts } from "../../../constants/skills";

const extrusion = { depth: 0.11, bevelEnabled: false, curveSegments: 6 };
const up = new Vector3(0, 1, 0);

function Logo({ id }) {
    const { paths, xml } = useLoader(SVGLoader, `/models/skills/${id}.svg`);
    const [, , width, height] = xml.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number);
    const scale = 2.65 / Math.max(width, height);
    const parts = useMemo(() => paths.flatMap((path) => {
        if (path.userData.style.fill === "none") return [];
        return SVGLoader.createShapes(path).map((shape) => ({
            shape, color: path.color,
        }));
    }), [paths]);

    return (
        <Center>
            <group scale={[scale, -scale, scale]}>
                {parts.map(({ shape, color }, index) => (
                    <mesh key={index} position-z={index * 0.002 / scale} scale={[1, 1, 1 / scale]}>
                        <extrudeGeometry args={[shape, extrusion]} />
                        <meshStandardMaterial color={color} roughness={0.55} side={DoubleSide} />
                    </mesh>
                ))}
            </group>
        </Center>
    );
}

function GitLogo() {
    const { scene } = useGLTF("/models/git-svg-transformed.glb");
    return <group scale={2.5}><Resize width><Center><primitive object={scene} /></Center></Resize></group>;
}

function Concept({ id }) {
    const { nodes, edges, shape } = concepts[id];
    return (
        <group scale={1.15}>
            {edges.map(([from, to]) => {
                const a = new Vector3(...nodes[from]);
                const b = new Vector3(...nodes[to]);
                const direction = b.clone().sub(a);
                const length = direction.length();
                return (
                    <mesh key={`${from}-${to}`} position={a.lerp(b, 0.5)}
                        quaternion={new Quaternion().setFromUnitVectors(up, direction.normalize())}>
                        <cylinderGeometry args={[0.032, 0.032, length, 8]} />
                        <meshStandardMaterial color="#91a4c5" />
                    </mesh>
                );
            })}
            {nodes.map((position, index) => (
                <mesh key={index} position={position}>
                    {shape === "cylinder" ? <cylinderGeometry args={[0.69, 0.69, 0.53, 24]} />
                        : shape === "box" ? <boxGeometry args={[0.45, 0.32, 0.28]} />
                            : <icosahedronGeometry args={[0.24, 1]} />}
                    <meshStandardMaterial color={["#69d7ff", "#b4a2ff", "#5ce3ad"][index % 3]} metalness={0.15} />
                </mesh>
            ))}
        </group>
    );
}

export default function ExpandedSkillScene({ id, rotation, reducedMotion, onReady }) {
    const model = useRef(null);
    useEffect(onReady, [onReady]);
    useFrame(() => {
        model.current.rotation.set(rotation.current.pitch, rotation.current.yaw, 0);
    });

    return (
        <>
            <ambientLight intensity={0.85} />
            <directionalLight position={[5, 5, 5]} intensity={1.7} />
            <directionalLight position={[-4, -2, 3]} intensity={0.55} />
            <Float speed={5.5} rotationIntensity={reducedMotion ? 0 : 0.5}
                floatIntensity={reducedMotion ? 0 : 0.9}>
                <group ref={model}>
                    {id === "git" ? <GitLogo /> : concepts[id] ? <Concept id={id} /> : <Logo id={id} />}
                </group>
            </Float>
        </>
    );
}
