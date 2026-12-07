import { FaAward, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";
import { experiences } from "../data/experience";

const Experience = () => {
  return (
    <section id="experience" className="bg-page py-24 text-fg">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">Training & Experience</h2>

          <p className="mx-auto mt-5 max-w-2xl text-muted">
            Professional software development training through accredited
            programmes, building practical skills in frontend, backend,
            databases, and modern development tools.
          </p>
        </div>

        <div className="space-y-10">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="rounded-3xl border border-line bg-alt p-8 shadow-sm transition-all duration-300 hover:border-accent hover:shadow-xl hover:shadow-accent/10"
            >
              {/* Header */}
              <div className="flex flex-col gap-6 md:flex-row md:justify-between">
                <div className="flex items-center gap-5">
                  <div>
                    <h3 className="text-2xl font-bold">{experience.role}</h3>

                    <p className="mt-1 text-lg text-accent-text">
                      {experience.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-raised px-4 py-2 text-sm text-muted">
                    <FaCalendarAlt aria-hidden="true" />
                    {experience.period}
                  </span>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mt-8 space-y-4">
                {experience.description.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <FaCheckCircle
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-accent-text"
                    />

                    <p className="text-muted">{item}</p>
                  </div>
                ))}
              </div>

              {/* Certificate */}
              {experience.certificate && (
                <div className="mt-8">
                  <a
                    href={experience.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-xl bg-accent px-6 py-3 font-medium text-white transition hover:bg-accent-hover"
                  >
                    <FaAward aria-hidden="true" />
                    View Certificate
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;