import { Code2, Palette, Database, GitBranch, Cloud, Coffee } from "lucide-react";

const Skills = () => {
  const skills = [
    {
      name: "HTML",
      icon: Code2,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      name: "CSS",
      icon: Palette,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      name: "JavaScript",
      icon: Code2,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      name: "Java",
      icon: Coffee,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      name: "Cloud",
      icon: Cloud,
      color: "text-sky-500",
      bgColor: "bg-sky-500/10",
    },
    {
      name: "Git",
      icon: GitBranch,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 md:mb-16">
          My <span className="gradient-text">Skills</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 card-hover animate-fade-in"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className={`${skill.bgColor} p-4 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-8 w-8 ${skill.color}`} />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm md:text-base">
                    {skill.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
