
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Upload, 
  FileText, 
  Zap, 
  Brain, 
  Shield, 
  CheckCircle,
  ArrowDown,
  Activity,
  Target,
  Database,
  Cpu,
  Network
} from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Technical Deep Dive
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            How It Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the advanced AI pipeline that powers CyberGuard's malware detection system. 
            From file upload to final classification, every step is optimized for accuracy and speed.
          </p>
        </div>

        {/* Detection Pipeline */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Detection Pipeline</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our hybrid approach combines multiple analysis techniques for comprehensive threat detection.
            </p>
          </div>

          <div className="space-y-8">
            {/* Step 1: File Upload */}
            <Card className="cyber-border">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center cyber-glow">
                      <Upload className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">1. Secure File Upload</h3>
                    <p className="text-muted-foreground mb-4">
                      Files are uploaded through encrypted channels to isolated processing environments. 
                      Initial validation checks file format, size, and basic integrity.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">SSL/TLS Encryption</Badge>
                      <Badge variant="secondary">Format Validation</Badge>
                      <Badge variant="secondary">Size Limits</Badge>
                      <Badge variant="secondary">Sandbox Isolation</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <ArrowDown className="h-8 w-8 text-muted-foreground" />
            </div>

            {/* Step 2: Static Analysis */}
            <Card className="cyber-border">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center cyber-glow">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">2. Static Analysis</h3>
                    <p className="text-muted-foreground mb-4">
                      Comprehensive examination of file structure without execution. Analyzes PE headers, 
                      import/export tables, strings, and calculates entropy to identify suspicious patterns.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div className="text-center p-3 bg-muted/30 rounded-lg">
                        <Database className="h-6 w-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">PE Headers</div>
                      </div>
                      <div className="text-center p-3 bg-muted/30 rounded-lg">
                        <Network className="h-6 w-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">Import Tables</div>
                      </div>
                      <div className="text-center p-3 bg-muted/30 rounded-lg">
                        <Activity className="h-6 w-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">String Analysis</div>
                      </div>
                      <div className="text-center p-3 bg-muted/30 rounded-lg">
                        <Target className="h-6 w-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">Entropy Calc</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <ArrowDown className="h-8 w-8 text-muted-foreground" />
            </div>

            {/* Step 3: Dynamic Analysis */}
            <Card className="cyber-border">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center cyber-glow">
                      <Zap className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">3. Dynamic Analysis</h3>
                    <p className="text-muted-foreground mb-4">
                      Controlled execution in virtualized sandbox environments to monitor runtime behavior. 
                      Tracks API calls, network activity, file operations, and system changes.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">API Monitoring</Badge>
                      <Badge variant="secondary">Network Traffic</Badge>
                      <Badge variant="secondary">File Operations</Badge>
                      <Badge variant="secondary">Registry Changes</Badge>
                      <Badge variant="secondary">Process Injection</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <ArrowDown className="h-8 w-8 text-muted-foreground" />
            </div>

            {/* Step 4: AI Processing */}
            <Card className="cyber-border">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center cyber-glow">
                      <Brain className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">4. AI Model Inference</h3>
                    <p className="text-muted-foreground mb-4">
                      Combined features from static and dynamic analysis are fed into our MobileNetV2 + FCNN 
                      architecture for final classification with confidence scoring.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Feature Fusion</Badge>
                      <Badge variant="secondary">MobileNetV2</Badge>
                      <Badge variant="secondary">Neural Network</Badge>
                      <Badge variant="secondary">Confidence Score</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <ArrowDown className="h-8 w-8 text-muted-foreground" />
            </div>

            {/* Step 5: Results */}
            <Card className="cyber-border">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center cyber-glow">
                      <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">5. Classification Results</h3>
                    <p className="text-muted-foreground mb-4">
                      Final binary classification (Malicious/Benign) with confidence percentage, 
                      threat types identified, and detailed analysis report generation.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Binary Classification</Badge>
                      <Badge variant="secondary">Confidence Score</Badge>
                      <Badge variant="secondary">Threat Types</Badge>
                      <Badge variant="secondary">Detailed Report</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Model Architecture */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Model Architecture</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our deep learning model combines pre-trained MobileNetV2 with custom fully connected layers 
              optimized for malware detection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Cpu className="mr-2 h-5 w-5" />
                  MobileNetV2 Base
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Pre-trained on ImageNet and fine-tuned for feature extraction from malware patterns.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Input Size:</span>
                    <span className="text-sm font-mono">224x224x3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Parameters:</span>
                    <span className="text-sm font-mono">3.4M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Feature Output:</span>
                    <span className="text-sm font-mono">1280 dimensions</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="mr-2 h-5 w-5" />
                  Classification Layers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Custom fully connected neural network for binary malware classification.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Hidden Layers:</span>
                    <span className="text-sm font-mono">512, 256, 128</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Activation:</span>
                    <span className="text-sm font-mono">ReLU + Dropout</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Output:</span>
                    <span className="text-sm font-mono">Sigmoid (Binary)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Training & Dataset */}
        <section className="mb-16">
          <Card className="cyber-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Database className="mr-3 h-6 w-6" />
                Training Dataset & Methodology
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary text-lg">Dataset Composition</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span>Malicious DLL Files</span>
                      <Badge variant="destructive">5,000</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span>Benign DLL Files</span>
                      <Badge variant="secondary">5,000</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span>Training Split</span>
                      <Badge variant="outline">80%</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span>Validation Split</span>
                      <Badge variant="outline">20%</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary text-lg">Training Configuration</h4>
                  <div className="space-y-2 text-muted-foreground">
                    <p><strong>Optimizer:</strong> Adam with learning rate 0.001</p>
                    <p><strong>Loss Function:</strong> Binary Cross-Entropy</p>
                    <p><strong>Batch Size:</strong> 32</p>
                    <p><strong>Epochs:</strong> 100 with early stopping</p>
                    <p><strong>Regularization:</strong> Dropout (0.5) + L2</p>
                    <p><strong>Hardware:</strong> GPU-accelerated training</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Performance Metrics */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Performance Metrics</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our model achieves state-of-the-art performance on malware detection benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="cyber-border text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">95.2%</div>
                <div className="text-sm font-medium mb-1">Accuracy</div>
                <div className="text-xs text-muted-foreground">Overall classification accuracy</div>
              </CardContent>
            </Card>

            <Card className="cyber-border text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">94.8%</div>
                <div className="text-sm font-medium mb-1">Precision</div>
                <div className="text-xs text-muted-foreground">Malware detection precision</div>
              </CardContent>
            </Card>

            <Card className="cyber-border text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">96.1%</div>
                <div className="text-sm font-medium mb-1">Recall</div>
                <div className="text-xs text-muted-foreground">Malware detection recall</div>
              </CardContent>
            </Card>

            <Card className="cyber-border text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">95.4%</div>
                <div className="text-sm font-medium mb-1">F1-Score</div>
                <div className="text-xs text-muted-foreground">Harmonic mean of precision/recall</div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
