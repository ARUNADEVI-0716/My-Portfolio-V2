import RecordSection from "../components/RecordSection";
import { achievements } from "../constants/achievements";

export default function Achievements() {
    return (
        <RecordSection id="achievements" title="Achievements">
            <div className="grid gap-5">
                {achievements.map(({ id, title, role, organizer, description }) => (
                    <article key={id} data-record-card className="card-border rounded-xl p-4 sm:p-6">
                        <p className="mb-2 text-sm font-semibold text-white-50">{role}</p>
                        <h3 className="text-xl font-semibold">{title}</h3>
                        <p className="mt-2 text-sm text-white-50">{organizer}</p>
                        <p className="mt-3 max-w-3xl text-white-50">{description}</p>
                    </article>
                ))}
            </div>
        </RecordSection>
    );
}
