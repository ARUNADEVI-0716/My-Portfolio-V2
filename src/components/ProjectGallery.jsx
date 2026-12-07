import { useEffect, useRef, useState } from "react";

export default function ProjectGallery({ project }) {
    const gallery = project.gallery ?? [];
    const [selected, setSelected] = useState(null);
    const dialog = useRef(null);
    const opener = useRef(null);
    const imagePath = (shot) => `/projects/${project.id}/${shot.file ?? "cover.webp"}`;

    useEffect(() => {
        if (selected !== null && !dialog.current.open) dialog.current.showModal();
    }, [selected]);

    if (!gallery.length) return null;

    const selectedShot = gallery[selected];
    const step = (direction) => setSelected((index) => (index + direction + gallery.length) % gallery.length);

    return (
        <section className="!w-full space-y-4" aria-labelledby="project-gallery-title">
            <h3 id="project-gallery-title" className="text-xl font-semibold">Application screenshots</h3>
            <div className="grid gap-4 sm:grid-cols-2">
                {gallery.map((shot, index) => (
                    <figure className="space-y-2" key={shot.file ?? index}>
                        <button className="block w-full overflow-hidden rounded-lg border border-white/15"
                            type="button" aria-label={`Enlarge screenshot ${index + 1}`}
                            onClick={(event) => {
                                opener.current = event.currentTarget;
                                setSelected(index);
                            }}>
                            <img className="aspect-video w-full bg-black object-contain"
                                src={imagePath(shot)} alt={shot.alt} loading="lazy" decoding="async" />
                        </button>
                        <figcaption className="text-sm text-white-50">{shot.caption}</figcaption>
                    </figure>
                ))}
            </div>
            <dialog ref={dialog} className="project-dialog w-[min(96vw,1100px)]" aria-label="Enlarged screenshot"
                onClose={(event) => {
                    event.stopPropagation();
                    setSelected(null);
                    opener.current?.focus();
                }}
                onKeyDown={(event) => {
                    if (gallery.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
                    event.preventDefault();
                    step(event.key === "ArrowLeft" ? -1 : 1);
                }}>
                {selectedShot && (
                    <div className="space-y-4 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm text-white-50" role="status">Screenshot {selected + 1} of {gallery.length}</p>
                            <button className="project-link" type="button" autoFocus
                                onClick={() => dialog.current.close()}>Close image</button>
                        </div>
                        <img className="max-h-[70dvh] w-full object-contain" src={imagePath(selectedShot)} alt={selectedShot.alt} />
                        <p className="text-sm text-white-50">{selectedShot.caption}</p>
                        {gallery.length > 1 && (
                            <div className="flex gap-2">
                                <button className="project-link" type="button" onClick={() => step(-1)}>Previous image</button>
                                <button className="project-link" type="button" onClick={() => step(1)}>Next image</button>
                            </div>
                        )}
                    </div>
                )}
            </dialog>
        </section>
    );
}
