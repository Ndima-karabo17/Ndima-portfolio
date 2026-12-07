const About = () => {
  const highlights = [
    "National Diploma in Computer Science (2025)",
    "Advanced Diploma in Computer Science (in progress)",
    "React & React Native Development",
    "REST API Development",
    "Database Design with PostgreSQL & MySQL",
    "Version Control using Git & GitHub",
    "Always learning new technologies",
  ];

  const stats = [
    { value: "10+", label: "Projects" },
    { value: "15+", label: "Technologies" },
    { value: "100%", label: "Commitment" },
    { value: "2025", label: "Diploma Completed" },
  ];

  return (
    <section id="about" className="bg-alt py-24 text-fg">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">About Me</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted">
            I'm a Computer Science graduate currently completing an advanced
            diploma, passionate about building modern web and mobile
            applications. I enjoy solving problems, learning new technologies,
            and creating software that improves people's lives.
          </p>
        </div>

        <div className="grid gap-16 md:grid-cols-2">
          {/* Left Side */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold">Who I Am</h3>

            <p className="mb-6 text-muted">
              I specialize in developing responsive web and mobile applications
              using modern technologies including React, TypeScript, Node.js,
              Java, C#, SQL, and ASP.NET.
            </p>

            <ul className="space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="text-xl text-accent-text"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-line bg-raised p-8 text-center shadow-sm"
              >
                <p className="text-4xl font-bold text-accent-text">
                  {stat.value}
                </p>
                <p className="mt-2 text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;