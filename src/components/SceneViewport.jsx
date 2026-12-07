import { Suspense, useEffect, useRef, useState } from "react";

export default function SceneViewport({ children, className, eager = false }) {
    const container = useRef(null);
    const [ready, setReady] = useState(eager);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = container.current;
        let inViewport = false;
        const updateVisibility = () => setVisible(inViewport && !document.hidden);
        const visibilityObserver = new IntersectionObserver(([entry]) => {
            inViewport = entry.isIntersecting && entry.intersectionRatio > 0;
            updateVisibility();
        });
        visibilityObserver.observe(node);

        const preloadObserver = eager ? null : new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setReady(true);
            preloadObserver.disconnect();
        }, { rootMargin: "240px 0px" });
        preloadObserver?.observe(node);
        document.addEventListener("visibilitychange", updateVisibility);

        return () => {
            visibilityObserver.disconnect();
            preloadObserver?.disconnect();
            document.removeEventListener("visibilitychange", updateVisibility);
        };
    }, [eager]);

    return (
        <div ref={container} className={className}>
            <Suspense fallback={null}>
                {ready && children(visible ? "always" : "never")}
            </Suspense>
        </div>
    );
}
