import { Linkedin, Github, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Davana Hiremath H S. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Built with passion using React & Tailwind CSS
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/davana-h-s-davana-h-s-440677321/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              aria-label="LinkedIn Profile"
            >
              <div className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                <Linkedin className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
              </div>
            </a>
            <a
              href="https://github.com/davana-hs"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              aria-label="GitHub Profile"
            >
              <div className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                <Github className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
              </div>
            </a>
          </div>

          {/* Back to Top */}
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <ArrowUp className="h-4 w-4" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
