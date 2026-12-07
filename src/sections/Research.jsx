import CertificatePreview from "../components/CertificatePreview";
import RecordSection from "../components/RecordSection";
import { research } from "../constants/research";

export default function Research() {
    return (
        <RecordSection id="research" title="Research">
            <div className="grid gap-5 md:grid-cols-2">
                {research.map(({ id, title, status, venue, date, description, publication, certificate }) => (
                    <article key={id} data-record-card className="card-border flex min-w-0 flex-col gap-4 rounded-xl p-4 sm:p-6">
                        <p className="text-sm font-semibold text-white-50">{status}</p>
                        <h3 className="text-xl font-semibold leading-snug">{title}</h3>
                        <p className="text-sm text-white-50">{venue}<br />{date}</p>
                        <p className="text-white-50">{description}</p>
                        {publication && (
                            <div>
                                <a href={publication} className="project-link" target="_blank" rel="noopener noreferrer">
                                    Read the publication <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        )}
                        <div className="mt-auto"><CertificatePreview certificate={certificate} /></div>
                    </article>
                ))}
            </div>
        </RecordSection>
    );
}
