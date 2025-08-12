
import { Link } from "react-router-dom";
import { Shield, Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">
                CyberGuard AI
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Deep Learning-Powered Malware Detection for Endpoint Security Research
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                About Project
              </Link>
              <Link to="/upload" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Upload & Detect
              </Link>
              <Link to="/how-it-works" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                How It Works
              </Link>
              <Link to="/documentation" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Documentation
              </Link>
            </div>
          </div>

          {/* Research */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Research</h3>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Dataset Info
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Model Architecture
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Training Scripts
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Publications
              </a>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Connect</h3>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm" className="h-8 w-8 px-0" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 px-0" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 px-0" asChild>
                <a href="mailto:research@cyberguard.ai">
                  <Mail className="h-4 w-4" />
                  <span className="sr-only">Email</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/40">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 CyberGuard AI Research Project. All rights reserved.
            </div>
            <div className="text-sm text-muted-foreground text-center md:text-right">
              <p className="mb-1">
                <strong>Disclaimer:</strong> This tool is for academic and research use only.
              </p>
              <p>Do not use for scanning illegal or unauthorized files.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
