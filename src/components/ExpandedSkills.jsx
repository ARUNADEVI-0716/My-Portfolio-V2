import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "react-responsive";
import { skillGroups } from "../constants/skills";

gsap.registerPlugin(ScrollTrigger);

const ExpandedSkillScene = lazy(() => import("./models/tech_logos/ExpandedSkillScene"));

class SceneBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch() {
        this.props.onFailure();
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}

function RenderSkills({ reducedMotion, root, wakeRef }) {
    const invalidate = useThree((state) => state.invalidate);
    useEffect(() => {
        wakeRef.current = invalidate;
        // The shared renderer stays idle when no new cards are near the viewport.
        const frame = () => {
            if (root.current?.querySelector('[data-skill-active="true"]')) invalidate();
        };
        window.addEventListener("scroll", frame, { passive: true });
        const timer = reducedMotion ? null : window.setInterval(frame, 1000 / 24);
        return () => {
            wakeRef.current = null;
            window.removeEventListener("scroll", frame);
            window.clearInterval(timer);
        };
    }, [invalidate, reducedMotion, root, wakeRef]);

    return <View.Port />;
}

function SkillCard({ name, id, reducedMotion, unavailable, wakeRef }) {
    const track = useRef(null);
    const rotation = useRef({ pitch: 0, yaw: 0 });
    const drag = useRef(null);
    const [active, setActive] = useState(false);
    const [status, setStatus] = useState("loading");
    const onReady = useCallback(() => setStatus("ready"), []);
    const onFailure = useCallback(() => setStatus("failed"), []);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setActive(entry.isIntersecting);
            if (!entry.isIntersecting) setStatus("loading");
            wakeRef.current?.();
        }, { rootMargin: "120px 0px" });
        observer.observe(track.current);
        return () => observer.disconnect();
    }, [wakeRef]);

    function rotate(dx, dy) {
        rotation.current.yaw += dx * 0.012;
        rotation.current.pitch = Math.max(-1.1, Math.min(1.1, rotation.current.pitch + dy * 0.012));
        wakeRef.current?.();
    }

    const canRotate = active && status === "ready" && !unavailable;

    return (
        <article className="expanded-skill-card card-border tech-card group relative overflow-hidden rounded-lg xl:rounded-full">
            <div className="tech-card-animated-bg" />
            <div className="tech-card-content !h-auto !gap-1 min-h-64 px-3 pb-8">
                <div ref={track}
                    className="expanded-skill-view relative grid h-48 w-full place-items-center focus-visible:outline focus-visible:-outline-offset-4"
                    role="group" aria-label={`${name} 3D model. Use arrow keys or drag to rotate.`}
                    tabIndex={unavailable || status === "failed" ? -1 : 0}
                    data-skill-active={active && !unavailable && status !== "failed"}
                    data-model-ready={canRotate}
                    onPointerDown={(event) => {
                        if (!canRotate || event.button !== 0) return;
                        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
                        event.currentTarget.setPointerCapture(event.pointerId);
                    }}
                    onPointerMove={(event) => {
                        const previous = drag.current;
                        if (previous?.id !== event.pointerId) return;
                        rotate(event.clientX - previous.x, event.clientY - previous.y);
                        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
                    }}
                    onLostPointerCapture={() => { drag.current = null; }}
                    onPointerCancel={() => { drag.current = null; }}
                    onKeyDown={(event) => {
                        if (!canRotate) return;
                        const steps = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] };
                        if (!Object.hasOwn(steps, event.key)) return;
                        event.preventDefault();
                        rotate(...steps[event.key]);
                    }}>
                    {active && !unavailable && (
                        <View className="pointer-events-none absolute inset-0">
                            <SceneBoundary onFailure={onFailure}>
                                <Suspense fallback={null}>
                                    <ExpandedSkillScene id={id} rotation={rotation} reducedMotion={reducedMotion} onReady={onReady} />
                                </Suspense>
                            </SceneBoundary>
                        </View>
                    )}
                    {(unavailable || active && status !== "ready") && (
                        <span className="pointer-events-none text-center text-sm text-white-50">
                            {unavailable || status === "failed" ? "3D model unavailable" : "Loading 3D model…"}
                        </span>
                    )}
                </div>
                <p className="max-w-[85%]">{name}</p>
            </div>
        </article>
    );
}

export default function ExpandedSkills() {
    const root = useRef(null);
    const wakeRef = useRef(null);
    const [initialized, setInitialized] = useState(false);
    const [unavailable, setUnavailable] = useState(false);
    const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
    const onFailure = useCallback(() => setUnavailable(true), []);
    const watchCanvas = useCallback((node) => {
        if (!node) return;
        node.addEventListener("webglcontextcreationerror", onFailure, true);
        return () => node.removeEventListener("webglcontextcreationerror", onFailure, true);
    }, [onFailure]);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setInitialized(true);
            observer.disconnect();
        }, { rootMargin: "120px 0px" });
        observer.observe(root.current);
        return () => observer.disconnect();
    }, []);

    useGSAP(() => {
        if (reducedMotion) return;
        gsap.utils.toArray(".expanded-skill-grid", root.current).forEach((grid) => {
            gsap.from(grid.children, {
                y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power2.inOut",
                scrollTrigger: { trigger: grid, start: "top 90%", once: true },
            });
        });
    }, { scope: root, dependencies: [reducedMotion], revertOnUpdate: true });

    return (
        <div ref={root} className="mt-16 space-y-12">
            {skillGroups.map(({ name, skills }, index) => (
                <section className="!w-full" key={name} aria-labelledby={`skill-category-${index}`}>
                    <h2 id={`skill-category-${index}`} className="mb-5 text-xl font-semibold md:text-2xl">{name}</h2>
                    <div className="expanded-skill-grid">
                        {skills.map(([name, id]) => (
                            <SkillCard key={id} name={name} id={id} reducedMotion={reducedMotion}
                                unavailable={unavailable} wakeRef={wakeRef} />
                        ))}
                    </div>
                </section>
            ))}
            {initialized && !unavailable && (
                <SceneBoundary onFailure={onFailure}>
                    <div ref={watchCanvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30">
                        <Canvas dpr={[1, 1.5]} frameloop="demand" style={{ pointerEvents: "none" }}
                            camera={{ position: [0, 0, 5], fov: 40 }}
                            onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFailure, { once: true })}>
                            <RenderSkills reducedMotion={reducedMotion} root={root} wakeRef={wakeRef} />
                        </Canvas>
                    </div>
                </SceneBoundary>
            )}
        </div>
    );
}
