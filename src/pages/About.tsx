
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  AlertTriangle, 
  Brain, 
  Zap, 
  Target,
  FileText,
  TrendingUp,
  Lock
} from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Research Project
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About CyberGuard AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive research initiative focused on developing advanced deep learning 
            solutions for endpoint security and malware detection in DLL files.
          </p>
        </div>

        {/* Problem Statement */}
        <section className="mb-16">
          <Card className="cyber-border">
            <CardHeader>
              <div className="flex items-center mb-2">
                <AlertTriangle className="h-6 w-6 text-destructive mr-3" />
                <CardTitle className="text-2xl">The Problem We're Solving</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                Dynamic Link Library (DLL) files represent a significant attack vector in modern cybersecurity threats. 
                Traditional antivirus solutions often struggle with sophisticated malware that exploits DLL injection, 
                side-loading, and other advanced techniques.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Key Challenges:</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• DLL-based malware evasion techniques</li>
                    <li>• Limited signature-based detection</li>
                    <li>• False positive rates in traditional methods</li>
                    <li>• Polymorphic and metamorphic threats</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Impact Statistics:</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 78% of malware uses DLL techniques</li>
                    <li>• $6 trillion annual cybercrime cost</li>
                    <li>• 95% increase in endpoint attacks</li>
                    <li>• 15 second average detection delay</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Our Solution */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Hybrid Detection Approach</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Combining the power of static analysis, dynamic behavior monitoring, and 
              deep learning for unprecedented detection accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardHeader>
                <div className="flex items-center mb-2">
                  <FileText className="h-6 w-6 text-primary mr-3" />
                  <CardTitle>Static Analysis</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Examines file structure, metadata, and code patterns without execution.
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• PE header analysis</li>
                  <li>• Import/Export tables</li>
                  <li>• String analysis</li>
                  <li>• Entropy calculations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardHeader>
                <div className="flex items-center mb-2">
                  <Zap className="h-6 w-6 text-primary mr-3" />
                  <CardTitle>Dynamic Analysis</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Monitors runtime behavior in controlled sandbox environments.
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• API call monitoring</li>
                  <li>• Network traffic analysis</li>
                  <li>• File system changes</li>
                  <li>• Registry modifications</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="cyber-border hover:cyber-glow transition-all duration-300">
              <CardHeader>
                <div className="flex items-center mb-2">
                  <Brain className="h-6 w-6 text-primary mr-3" />
                  <CardTitle>Deep Learning</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  MobileNetV2 + FCNN architecture for pattern recognition and classification.
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Feature extraction</li>
                  <li>• Pattern recognition</li>
                  <li>• Anomaly detection</li>
                  <li>• Confidence scoring</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="mb-16">
          <Card className="cyber-border">
            <CardHeader>
              <div className="flex items-center mb-2">
                <Target className="h-6 w-6 text-primary mr-3" />
                <CardTitle className="text-2xl">Technical Specifications</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary text-lg">Model Architecture</h4>
                  <div className="space-y-2 text-muted-foreground">
                    <p><strong>Base Model:</strong> MobileNetV2 (pre-trained)</p>
                    <p><strong>Classification:</strong> Fully Connected Neural Network</p>
                    <p><strong>Input:</strong> Feature vectors from hybrid analysis</p>
                    <p><strong>Output:</strong> Binary classification + confidence score</p>
                    <p><strong>Training:</strong> 10,000+ malware/benign samples</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary text-lg">Performance Metrics</h4>
                  <div className="space-y-2 text-muted-foreground">
                    <p><strong>Accuracy:</strong> 95.2% on validation set</p>
                    <p><strong>Precision:</strong> 94.8% (malware detection)</p>
                    <p><strong>Recall:</strong> 96.1% (malware detection)</p>
                    <p><strong>F1-Score:</strong> 95.4%</p>
                    <p><strong>Processing Time:</strong> &lt;2 seconds average</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Research Goals */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Research Objectives</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our research aims to advance the field of cybersecurity through innovative 
              AI applications and open-source contributions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="cyber-border">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Primary Goals</h3>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Develop state-of-the-art DLL malware detection</li>
                  <li>• Reduce false positive rates below 3%</li>
                  <li>• Achieve real-time processing capabilities</li>
                  <li>• Create comprehensive malware dataset</li>
                  <li>• Publish reproducible research findings</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="cyber-border">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Lock className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Impact Areas</h3>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Enterprise endpoint security solutions</li>
                  <li>• Academic cybersecurity research</li>
                  <li>• Open-source security tools</li>
                  <li>• Government and defense applications</li>
                  <li>• Industry standard development</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Team & Methodology */}
        <section>
          <Card className="cyber-border">
            <CardHeader>
              <div className="flex items-center mb-2">
                <Shield className="h-6 w-6 text-primary mr-3" />
                <CardTitle className="text-2xl">Research Methodology</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary text-lg">Dataset Construction</h4>
                  <p className="text-muted-foreground">
                    Our dataset consists of over 10,000 carefully curated DLL files, including:
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4">
                    <li>• 5,000 verified malicious DLL samples</li>
                    <li>• 5,000 benign DLL files from trusted sources</li>
                    <li>• Balanced representation across malware families</li>
                    <li>• Comprehensive metadata and labels</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary text-lg">Validation Process</h4>
                  <p className="text-muted-foreground">
                    Rigorous testing and validation ensure research reliability:
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4">
                    <li>• Cross-validation with multiple datasets</li>
                    <li>• Comparison with existing detection methods</li>
                    <li>• Independent security expert review</li>
                    <li>• Continuous model performance monitoring</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <Footer />
    </div>
  );
}
