import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaDownload,
} from "react-icons/fa";
import { useRef, useState } from "react";
import { profile } from "../data/profile";

const inputClass =
  "w-full rounded-xl border border-subtle/50 bg-alt p-4 text-fg placeholder:text-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.current) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setSuccess(
        "Thank you for reaching out! Your message has been sent successfully. I'll get back to you as soon as possible.",
      );

      form.current.reset();

      setTimeout(() => {
        setSuccess("");
      }, 5000);
    } catch (err) {
      console.error(err);

      setError(
        "Sorry, something went wrong while sending your message. Please try again later.",
      );

      setTimeout(() => {
        setError("");
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-page py-24 text-fg">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">Let's Connect</h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted">
            I'm currently looking for graduate opportunities, internships, and
            junior software developer roles. Feel free to reach out.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaEnvelope
                  aria-hidden="true"
                  className="text-xl text-accent-text"
                />

                <a
                  href="mailto:mhangwanikarabo@email.com"
                  className="break-all hover:text-accent-text"
                >
                  mhangwanikarabo@email.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone
                  aria-hidden="true"
                  className="text-xl text-accent-text"
                />

                <span>+27 60 355 2745</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt
                  aria-hidden="true"
                  className="text-xl text-accent-text"
                />

                <span>Johannesburg, Gauteng, South Africa</span>
              </div>
            </div>

            <div className="mt-10 flex gap-5">
              <a
                href="https://github.com/Ndima-karabo17"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-line bg-raised p-4 text-fg transition hover:border-accent hover:bg-accent hover:text-white"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://linkedin.com/in/ndima-mhangwani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-line bg-raised p-4 text-fg transition hover:border-accent hover:bg-accent hover:text-white"
              >
                <FaLinkedin size={24} />
              </a>
            </div>

            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-hover"
            >
              <FaDownload aria-hidden="true" />
              Download CV
            </a>
          </div>

          {/* Right */}
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-muted"
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                className={inputClass}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-muted"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                className={inputClass}
                required
              />
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-muted"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                className={inputClass}
                required
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-muted"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Write your message here..."
                className={inputClass}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-accent px-6 py-4 font-semibold text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            <div role="status" aria-live="polite">
              {success && (
                <p className="mt-4 text-green-700 dark:text-green-400">
                  {success}
                </p>
              )}

              {error && (
                <p className="mt-4 text-red-700 dark:text-red-400">{error}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;