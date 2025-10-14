import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calculator, Cloud } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Simple Calculator",
      description:
        "A fully functional calculator built with vanilla JavaScript featuring smooth UI animations and support for multiple arithmetic operations including addition, subtraction, multiplication, and division.",
      technologies: ["HTML", "CSS", "JavaScript"],
      icon: Calculator,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Cloud File Storage Simulation",
      description:
        "A Java-based project that simulates cloud file storage operations with features for file upload, download, and basic cloud management. Implements object-oriented principles and file handling.",
      technologies: ["Java", "File I/O", "OOP"],
      icon: Cloud,
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 md:mb-16">
          My <span className="gradient-text">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card
                key={project.title}
                className="group overflow-hidden card-hover animate-fade-in border-2 hover:border-primary/50"
                style={{
                  animationDelay: `${index * 200}ms`,
                }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl md:text-2xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-sm md:text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
