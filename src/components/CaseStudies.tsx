
const data = {
  title: "Case Studies",
  description:
    "Solving user & business problems through real-world digital solutions and system improvements.",
  works: [
    {
      category: "Manufactur",
      title: "Digital Attendance System",
      description:
        "A digital attendance solution using Power Apps and Power BI to improve efficiency and data accuracy in manufacturing environment.",
      thumbnail: "/digital-system.png",
      color: "bg-orange-500",
      tag: "bg-orange-100 text-orange-600",
    },
    {
      category: "Automation",
      title: "Automated Henkaten Flow using Power Automate",
      description:
        "An automated workflow using Power Automate to handle production notifications (Henkaten) and synchronize data from multiple databases",
      thumbnail: "/automate.png",
      color: "bg-blue-600",
      tag: "bg-blue-100 text-blue-600",
    },
    {
      category: "Web Development",
      title: "Corporate Website Development with React",
      description:
        "Developed a responsive company profile website using React to present company information, services, and projects in a modern and structured way.",
      thumbnail: "/company-profile.png",
      color: "bg-emerald-600",
      tag: "bg-emerald-100 text-emerald-600",
    },
  ],
};

const CaseStudies = () => {
  return (
    <section className="bg-white py-24 text-black">
      <div className="container mx-auto px-4">

        {/* ===== HEADER ===== */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-extrabold">
            {data.title}
          </h2>
          <p className="text-gray-500">
            {data.description}
          </p>
        </div>

        {/* ===== WORKS ===== */}
        <div className="flex flex-col gap-28">
          {data.works.map((work, idx) => (
            <div
              key={idx}
              className="
                grid grid-cols-1 items-center gap-12
                md:grid-cols-2
              "
            >
              {/* TEXT */}
              <div
                className={`space-y-5 ${
                  idx % 2 === 0 ? "md:order-1" : "md:order-2"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-4 py-1 text-xs font-semibold ${work.tag}`}
                >
                  {work.category}
                </span>

                <h3 className="text-2xl font-bold">
                  {work.title}
                </h3>

                <p className="max-w-lg text-gray-500">
                  {work.description}
                </p>

                <button
                  className={`
                    inline-flex items-center gap-2 rounded-md
                    px-6 py-3 text-sm font-semibold text-white
                    transition hover:opacity-90
                    ${work.color}
                  `}
                >
                  View case study →
                </button>
              </div>

              {/* IMAGE */}
              <div
                className={`${
                  idx % 2 === 0 ? "md:order-2" : "md:order-1"
                }`}
              >
                <img
                  src={work.thumbnail}
                  alt={work.title}
                  className="
                    w-full rounded-xl
                    shadow-lg
                    object-cover
                  "
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CaseStudies;
