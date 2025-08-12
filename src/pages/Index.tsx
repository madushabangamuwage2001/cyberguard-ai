
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import TestimonialsSection from '@/components/ui/TestimonialsSection';
import { 
  Shield, 
  Zap, 
  Brain, 
  FileText, 
  Upload, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Lock,
  ArrowRight
} from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              🔬 Academic Research Project
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-green-400 bg-clip-text text-transparent leading-tight">
              Intelligent Malware Detection for Safer Endpoints
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Advanced deep learning-powered cybersecurity research platform that detects malware in .dll files 
              using hybrid static and dynamic analysis with MobileNetV2 architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-lg px-8 cyber-glow">
                <Link to="/upload">
                  <Upload className="mr-2 h-5 w-5" />
                  Start a File Scan
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8">
                <Link to="/about">
                  <FileText className="mr-2 h-5 w-5" />
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose CyberGuard AI?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our research combines cutting-edge AI with cybersecurity expertise to deliver 
              unprecedented malware detection capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Brain className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Deep Learning Powered</h3>
                </div>
                <p className="text-muted-foreground">
                  MobileNetV2 + FCNN architecture trained on extensive malware datasets 
                  for accurate threat detection.
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Zap className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Hybrid Analysis</h3>
                </div>
                <p className="text-muted-foreground">
                  Combines static and dynamic analysis techniques for comprehensive 
                  malware detection and classification.
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">High Accuracy</h3>
                </div>
                <p className="text-muted-foreground">
                  Achieves superior detection rates with low false positives 
                  through advanced neural network optimization.
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Lock className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Secure Processing</h3>
                </div>
                <p className="text-muted-foreground">
                  All file analysis is performed in isolated environments 
                  with enterprise-grade security measures.
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Shield className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">DLL Specialization</h3>
                </div>
                <p className="text-muted-foreground">
                  Specifically optimized for detecting malware in Dynamic Link Library 
                  files, a common attack vector.
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <FileText className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Research Ready</h3>
                </div>
                <p className="text-muted-foreground">
                  Complete documentation, datasets, and reproducible experiments 
                  for academic research and validation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">95%+</div>
              <div className="text-lg font-medium">Detection Accuracy</div>
              <div className="text-sm text-muted-foreground">On validation dataset</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">&lt;2s</div>
              <div className="text-lg font-medium">Analysis Time</div>
              <div className="text-sm text-muted-foreground">Average scan duration</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">10K+</div>
              <div className="text-lg font-medium">Training Samples</div>
              <div className="text-sm text-muted-foreground">Malware and benign files</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience Advanced Malware Detection?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Upload your .dll files and see our AI-powered detection system in action. 
            Perfect for cybersecurity research and academic exploration.
          </p>
          <Button size="lg" asChild className="text-lg px-8 cyber-glow">
            <Link to="/upload">
              Upload & Detect Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
      <TestimonialsSection />

      <Footer />
    </div>
  );
}
