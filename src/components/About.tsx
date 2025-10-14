const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 md:mb-16 animate-fade-in">
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4 md:space-y-6 animate-fade-in-up">
            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground">
              Frontend Developer & Student
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I'm Davana Hiremath H S, a frontend web developer. 
              I enjoy building performant, accessible web apps and exploring cloud technologies.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I'm a student who is interested in cloud computing and have completed a few 
              related courses. I'm passionate about creating seamless user experiences and 
              scalable solutions.
            </p>
            <div className="pt-4">
              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
                  <span className="text-sm font-medium text-primary">Frontend Developer</span>
                </div>
                <div className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
                  <span className="text-sm font-medium text-primary">Cloud Enthusiast</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
