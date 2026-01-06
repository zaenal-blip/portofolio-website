const experiences = [
  {
    company: "PT Toyota Motor Manufacturing Indonesia",
    role: "Production Staff – Digital Transformation",
    period: "2023 – Present",
    points: [
      "Developed internal automation systems using Power Apps and Power Automate to digitize manual production processes.",
      "Built Henkaten notification flows to improve response time on production issues.",
      "Automated data collection and synchronization from databases to SharePoint and Power BI.",
      "Created real-time operational dashboards using Power BI for production monitoring.",
      "Developed internal web applications using React, TypeScript, and Tailwind CSS.",
      "Bridged production needs with digital solutions by collaborating with cross-functional teams.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-white py-24 text-black">
      <div className="container mx-auto px-4">

        {/* ===== TITLE ===== */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Experience
          </h2>
          <p className="mt-3 font-mono text-black/60">
            Professional experience in manufacturing & digital systems
          </p>
        </div>

        {/* ===== EXPERIENCE LIST ===== */}
        <div className="mx-auto max-w-4xl space-y-16">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="
                relative rounded-xl
                border border-white/[0.05]
                bg-white/[0.03]
                p-8 md:p-10
                shadow-[0_10px_60px_rgba(0,0,0,0.1)]
              "
            >
              {/* TIMELINE DOT */}
              <div/>

              {/* HEADER */}
              <div className="mb-6">
                <h3 className="text-xl font-bold md:text-2xl">
                  {exp.company}
                </h3>
                <p className="mt-1 text-sm text-black/70">
                  {exp.role}
                </p>
                <p className="mt-1 font-mono text-xs text-black/50">
                  {exp.period}
                </p>
              </div>

              {/* CONTENT */}
              <ul className="space-y-3 text-black/75">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-green-400" />
                    <span className="leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
