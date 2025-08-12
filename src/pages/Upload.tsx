
import { useState, useCallback } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { 
  Upload, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  X,
  Shield,
  Zap,
  Clock,
  Activity
} from "lucide-react";

interface ScanResult {
  filename: string;
  status: 'malicious' | 'benign';
  confidence: number;
  scanTime: number;
  threats?: string[];
}

export default function UploadPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const { toast } = useToast();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFileSelection(files);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFileSelection(files);
    }
  }, []);

  const handleFileSelection = (files: File[]) => {
    if (files.length === 0) return;
    
    const file = files[0];
    
    // Validate file type
    if (!file.name.toLowerCase().endsWith('.dll')) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a .dll file for analysis.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please upload a file smaller than 50MB.",
        variant: "destructive",
      });
      return;
    }

    setUploadedFile(file);
    setScanResult(null);
    
    toast({
      title: "File Uploaded",
      description: `${file.name} is ready for analysis.`,
    });
  };

  const startScan = async () => {
    if (!uploadedFile) return;

    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scanning process
    const steps = [
      { step: 'Uploading file...', progress: 20 },
      { step: 'Static analysis...', progress: 40 },
      { step: 'Dynamic analysis...', progress: 60 },
      { step: 'AI model inference...', progress: 80 },
      { step: 'Generating report...', progress: 100 },
    ];

    for (const { step, progress } of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setScanProgress(progress);
    }

    // Simulate random result (in real app, this would be the Flask API response)
    const isMalicious = Math.random() > 0.3;
    const confidence = Math.random() * 20 + 80; // 80-100%
    
    const result: ScanResult = {
      filename: uploadedFile.name,
      status: isMalicious ? 'malicious' : 'benign',
      confidence: Math.round(confidence * 100) / 100,
      scanTime: Math.round((Math.random() * 2 + 0.5) * 100) / 100,
      threats: isMalicious ? ['DLL Injection', 'Process Hollowing', 'Registry Manipulation'] : undefined,
    };
    
    setScanResult(result);
    setIsScanning(false);
    
    toast({
      title: "Scan Complete",
      description: `File analyzed successfully. Status: ${result.status}`,
      variant: result.status === 'malicious' ? "destructive" : "default",
    });
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setScanResult(null);
    setScanProgress(0);
    setIsScanning(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Malware Detection
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Upload & Detect
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload your .dll files for advanced AI-powered malware detection. 
            Our hybrid analysis system provides accurate results in seconds.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Upload Area */}
          {!uploadedFile && (
            <Card className="cyber-border mb-8">
              <CardContent className="p-8">
                <div
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-300 ${
                    isDragging
                      ? 'border-primary bg-primary/5 cyber-glow'
                      : 'border-muted-foreground/30 hover:border-primary/50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">Upload DLL File</h3>
                  <p className="text-muted-foreground mb-6">
                    Drag and drop your .dll file here, or click to browse
                  </p>
                  <div className="space-y-4">
                    <Button size="lg" className="cyber-glow" onClick={() => document.getElementById('file-input')?.click()}>
                      <FileText className="mr-2 h-5 w-5" />
                      Choose File
                    </Button>
                    <input
                      id="file-input"
                      type="file"
                      accept=".dll"
                      className="hidden"
                      onChange={handleFileInput}
                    />
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>• Supported format: .dll files only</p>
                      <p>• Maximum file size: 50MB</p>
                      <p>• Files are processed securely and not stored</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* File Info & Scan */}
          {uploadedFile && !scanResult && (
            <Card className="cyber-border mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  File Ready for Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{uploadedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={resetUpload}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {isScanning && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Scanning Progress</span>
                      <span className="text-sm text-muted-foreground">{scanProgress}%</span>
                    </div>
                    <Progress value={scanProgress} className="h-3" />
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Activity className="mr-2 h-4 w-4 animate-pulse" />
                      Analyzing file with AI-powered detection system...
                    </div>
                  </div>
                )}

                {!isScanning && (
                  <Button size="lg" onClick={startScan} className="w-full cyber-glow">
                    <Shield className="mr-2 h-5 w-5" />
                    Start Security Scan
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Scan Results */}
          {scanResult && (
            <Card className="cyber-border mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  {scanResult.status === 'malicious' ? (
                    <AlertTriangle className="mr-2 h-5 w-5 text-destructive" />
                  ) : (
                    <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                  )}
                  Scan Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold mb-1">
                      {scanResult.confidence}%
                    </div>
                    <div className="text-sm text-muted-foreground">Confidence</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold mb-1">
                      {scanResult.scanTime}s
                    </div>
                    <div className="text-sm text-muted-foreground">Scan Time</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Badge 
                      className={`text-sm px-3 py-1 ${
                        scanResult.status === 'malicious' 
                          ? 'bg-destructive/10 text-destructive border-destructive/20' 
                          : 'bg-green-500/10 text-green-500 border-green-500/20'
                      }`}
                    >
                      {scanResult.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                <Alert className={
                  scanResult.status === 'malicious' 
                    ? 'border-destructive/50 bg-destructive/5' 
                    : 'border-green-500/50 bg-green-500/5'
                }>
                  <AlertDescription className="text-center">
                    <strong className="text-lg">
                      {scanResult.status === 'malicious' ? '⚠️ MALWARE DETECTED' : '✅ FILE IS CLEAN'}
                    </strong>
                    <br />
                    <span className="text-sm">
                      Our AI model is {scanResult.confidence}% confident in this classification.
                    </span>
                  </AlertDescription>
                </Alert>

                {scanResult.threats && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-destructive">Detected Threats:</h4>
                    <div className="flex flex-wrap gap-2">
                      {scanResult.threats.map((threat, index) => (
                        <Badge key={index} variant="destructive" className="text-xs">
                          {threat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-4">
                  <Button onClick={resetUpload} variant="outline" className="flex-1">
                    Scan Another File
                  </Button>
                  <Button className="flex-1 cyber-glow">
                    <FileText className="mr-2 h-4 w-4" />
                    Download Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security Notice */}
          <Alert className="cyber-border">
            <Shield className="h-4 w-4" />
            <AlertDescription>
              <strong>Security Notice:</strong> All uploaded files are processed in isolated 
              sandbox environments and are automatically deleted after analysis. Your files 
              are never stored or shared. This tool is for research and educational purposes only.
            </AlertDescription>
          </Alert>
        </div>
      </div>

      <Footer />
    </div>
  );
}
