import { Download, FileText, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Resume = () => {
  const handleDownload = () => {
    // Create a simple resume content
    const resumeContent = `
DAVANA HIREMATH H S
Frontend Developer & Cloud Enthusiast

Email: davanahs123@gmail.com
LinkedIn: linkedin.com/in/davana-h-s-davana-h-s-440677321/
GitHub: github.com/davana-hs

ABOUT
Frontend web developer passionate about building performant, accessible web applications 
and exploring cloud technologies. Student interested in cloud computing with completed 
related coursework.

SKILLS
• Frontend: HTML, CSS, JavaScript
• Programming: Java
• Tools: Git
• Cloud Technologies

PROJECTS
Simple Calculator
- Built using HTML, CSS, and JavaScript
- Smooth UI with multiple arithmetic operations

Cloud File Storage Simulation
- Java-based project simulating file upload/download
- Basic cloud operations implementation

EDUCATION
Student - Cloud Computing Focus
`;

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Davana_Hiremath_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text mb-4">
                Resume
              </h1>
              <p className="text-lg text-muted-foreground">
                Download my resume to learn more about my skills and experience
              </p>
            </div>

            <Card className="p-8 md:p-12 animate-fade-in-up shadow-lg">
              {/* Header */}
              <div className="text-center mb-8 pb-8 border-b border-border">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Davana Hiremath H S
                </h2>
                <p className="text-xl text-primary mb-6">
                  Frontend Developer & Cloud Enthusiast
                </p>
                
                <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>davanahs123@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-primary" />
                  About
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Frontend web developer passionate about building performant, accessible web applications 
                  and exploring cloud technologies. Student interested in cloud computing with completed 
                  related coursework.
                </p>
              </div>

              {/* Skills */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">Skills</h3>
                <div className="space-y-2">
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Frontend:</span> HTML, CSS, JavaScript
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Programming:</span> Java
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Tools:</span> Git
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Cloud:</span> Cloud Technologies
                  </p>
                </div>
              </div>

              {/* Projects */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">Projects</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-medium text-foreground mb-2">Simple Calculator</h4>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Built using HTML, CSS, and JavaScript</li>
                      <li>Smooth UI with multiple arithmetic operations</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground mb-2">Cloud File Storage Simulation</h4>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Java-based project simulating file upload/download</li>
                      <li>Basic cloud operations implementation</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <div className="text-center pt-8 border-t border-border">
                <Button 
                  onClick={handleDownload}
                  size="lg"
                  className="gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Resume;
