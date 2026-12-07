import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { education } from "../data/education";

const Education = () => {
  return (
    <section id="education" className="bg-alt py-24 text-fg">
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">Education</h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted">
            My academic journey has provided a strong foundation in software
            development, programming, databases, and problem-solving.
          </p>
        </div>

        {/* Cards */}
        <div className="space-y-8">
          {education.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-line bg-card p-8 shadow-sm transition duration-300 hover:border-accent hover:shadow-xl"
            >
              <div className="flex flex-col gap-6 md:flex-row md:justify-between">
                <div className="flex items-center gap-5">
                  <div>
                    <h3 className="text-2xl font-bold">
                      {item.qualification}
                    </h3>

                    <p className="mt-2 text-lg text-accent-text">
                      {item.institution}
                    </p>

                    {item.location && (
                      <p className="mt-2 flex items-center gap-2 text-muted">
                        <FaMapMarkerAlt aria-hidden="true" />
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-raised px-4 py-2 text-sm text-muted">
                    <FaCalendarAlt aria-hidden="true" />
                    {item.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;