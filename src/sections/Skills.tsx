import { skillCategories } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="bg-page py-24 text-fg">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">Technical Skills</h2>

          <p className="mt-4 text-muted">
            Technologies and tools I use to build modern applications.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-line bg-alt p-6 shadow-sm transition hover:-translate-y-2 hover:border-accent hover:shadow-lg"
            >
              <h3 className="mb-5 text-2xl font-semibold text-accent-text">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-raised px-4 py-2 text-sm text-fg transition hover:border-accent hover:bg-accent hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;