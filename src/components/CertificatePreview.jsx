import { useRef } from "react";

export default function CertificatePreview({ certificate }) {
    const dialog = useRef(null);
    const opener = useRef(null);
    const { src, width, height, label } = certificate;

    return (
        <div>
            <button ref={opener} type="button" aria-haspopup="dialog" aria-label={`Enlarge ${label}`}
                className="block w-full overflow-hidden rounded-lg border border-white/15 bg-black text-left hover:border-white/45"
                onClick={() => dialog.current.showModal()}>
                <img src={src} width={width} height={height} alt="" className="block h-auto w-full"
                    loading="lazy" decoding="async" />
                <span className="block px-3 py-2 text-sm text-white-50">Enlarge certificate preview</span>
            </button>
            <dialog ref={dialog} aria-label={label} className="project-dialog certificate-dialog w-[min(96vw,1100px)]"
                onClose={() => opener.current?.focus({ preventScroll: true })}>
                <div className="space-y-4 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-white-50">{label}</p>
                        <button autoFocus type="button" className="project-link" onClick={() => dialog.current.close()}>
                            Close preview
                        </button>
                    </div>
                    <img src={src} width={width} height={height} alt={label} loading="lazy"
                        className="max-h-[72dvh] w-full object-contain" />
                </div>
            </dialog>
        </div>
    );
}
