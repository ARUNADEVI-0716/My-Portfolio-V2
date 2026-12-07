import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RecordSection({ id, title, children }) {
    const scope = useRef(null);
    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.utils.toArray("[data-record-card]", scope.current).forEach((card) => {
                gsap.from(card, {
                    opacity: 0,
                    y: 24,
                    duration: 0.6,
                    ease: "power2.out",
                    scrollTrigger: { trigger: card, start: "top 92%", once: true },
                });
            });
        });
        return () => media.revert();
    }, { scope });

    return (
        <section id={id} ref={scope} aria-labelledby={`${id}-title`} className="section-padding scroll-mt-24">
            <div className="mx-auto max-w-5xl">
                <h2 id={`${id}-title`} className="mb-8 text-3xl font-semibold md:text-5xl">{title}</h2>
                {children}
            </div>
        </section>
    );
}
