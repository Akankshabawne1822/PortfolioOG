import React from "react";

function SkillSection() {
  const skills = [
    "Java",
    "Spring Boot",
    "ReactJS",
    "Tailwind CSS",
    "JavaScript",
    "MySQL",
    "MongoDB",
    "Hibernate",
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-b from-[#0a192f] via-[#112240] to-[#0a192f] text-white overflow-hidden"
    >
      <h2 className="text-4xl font-bold text-center mb-12 tracking-wide">
        Technical Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto px-6 text-center">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg 
                       hover:scale-110 hover:bg-blue-500/20 
                       transition-all duration-500 transform
                       opacity-0 animate-[fadeInUp_0.8s_ease_forwards]"
            style={{
              animationDelay: `${index * 0.2}s`,
            }}
          >
            <p className="text-lg font-semibold">{skill}</p>
          </div>
        ))}
      </div>

      {/* Internal Animation Style */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
}

export default SkillSection;
