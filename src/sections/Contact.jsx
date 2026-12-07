import { lazy, useRef, useState } from "react";
import TitleHeader from "../components/TitleHeader";
import SceneViewport from "../components/SceneViewport";

const ContactExperience = lazy(() => import("../components/models/contact/ContactExperience"));

const Contact = () => {
    const submitting = useRef(false);
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting.current || e.currentTarget.elements.botcheck.checked) return;

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
        if (!accessKey) {
            setFeedback("The contact form is currently unavailable. Please try again later.");
            return;
        }

        submitting.current = true;
        setLoading(true);
        setFeedback("Sending your message…");
        try {
            const payload = new FormData(e.currentTarget);
            payload.set("access_key", accessKey);
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { Accept: "application/json" },
                body: payload,
                signal: AbortSignal.timeout(20000),
            });
            const result = await response.json();
            if (!response.ok || result.success !== true) {
                setFeedback("We could not send your message. Please try again.");
                return;
            }
            setForm({ name: "", email: "", message: "" });
            setFeedback("Message sent. Thank you for getting in touch!");
        } catch {
            setFeedback("We could not send your message. Please try again.");
        } finally {
            submitting.current = false;
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="flex-center section-padding">
            <div className="w-full h-full md:px-10 px-5">
                <TitleHeader
                    title="Get in Touch – Let’s Connect"
                    sub="💬 Have questions or ideas? Let’s talk! 🚀"
                />
                <div className="grid-12-cols mt-16">
                    <div className="xl:col-span-5">
                        <div className="flex-center card-border rounded-xl p-10">
                            <form
                                onSubmit={handleSubmit}
                                className="w-full flex flex-col gap-7"
                            >
                                <div>
                                    <label htmlFor="name">Your name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        readOnly={loading}
                                        placeholder="What’s your good name?"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        readOnly={loading}
                                        placeholder="What’s your email address?"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message">Your Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        readOnly={loading}
                                        placeholder="How can I help you?"
                                        rows="5"
                                        required
                                    />
                                </div>

                                <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
                                <button type="submit" disabled={loading}>
                                    <div className="cta-button group">
                                        <div className="bg-circle" />
                                        <p className="text">
                                            {loading ? "Sending..." : "Send Message"}
                                        </p>
                                        <div className="arrow-wrapper">
                                            <img src="/images/arrow-down.svg" alt="arrow" />
                                        </div>
                                    </div>
                                </button>
                                <p role="status" className="empty:sr-only text-white-50 text-sm">
                                    {feedback}
                                </p>
                            </form>
                        </div>
                    </div>
                    <div className="xl:col-span-7 min-h-96 relative">
                        <SceneViewport className="bg-[#cd7c2e] absolute inset-0 hover:cursor-grab rounded-3xl overflow-hidden">
                            {(frameloop) => <ContactExperience frameloop={frameloop} />}
                        </SceneViewport>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
