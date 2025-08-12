
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  BookOpen, 
  Code, 
  Download, 
  Settings, 
  Database,
  Terminal,
  FileText,
  ExternalLink,
  Copy,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

export default function Documentation() {
  const [copiedStates, setCopiedStates] = useState<{[key: string]: boolean}>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates({...copiedStates, [id]: true});
    setTimeout(() => {
      setCopiedStates({...copiedStates, [id]: false});
    }, 2000);
  };

  const CodeBlock = ({ code, language, id }: { code: string; language: string; id: string }) => (
    <div className="relative">
      <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
        <code className={`language-${language}`}>{code}</code>
      </pre>
      <Button
        size="sm"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-8 p-0"
        onClick={() => copyToClipboard(code, id)}
      >
        {copiedStates[id] ? (
          <CheckCircle className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Developer Resources
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Documentation
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete setup guide, API documentation, and research resources for implementing 
            and extending the CyberGuard AI malware detection system.
          </p>
        </div>

        <Tabs defaultValue="setup" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 cyber-border">
            <TabsTrigger value="setup">Setup Guide</TabsTrigger>
            <TabsTrigger value="api">API Reference</TabsTrigger>
            <TabsTrigger value="dataset">Dataset Info</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
          </TabsList>

          {/* Setup Guide */}
          <TabsContent value="setup" className="space-y-8">
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="mr-2 h-5 w-5" />
                  Local Setup Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <Terminal className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Prerequisites:</strong> Python 3.8+, pip, virtualenv, and at least 8GB RAM recommended.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">1. Clone the Repository</h4>
                  <CodeBlock 
                    code={`git clone https://github.com/cyberguard-ai/malware-detection.git
cd malware-detection`}
                    language="bash"
                    id="clone"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">2. Setup Virtual Environment</h4>
                  <CodeBlock 
                    code={`python -m venv cyberguard_env
source cyberguard_env/bin/activate  # On Windows: cyberguard_env\\Scripts\\activate
pip install --upgrade pip`}
                    language="bash"
                    id="venv"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">3. Install Dependencies</h4>
                  <CodeBlock 
                    code={`pip install -r requirements.txt
# For GPU support (optional)
pip install tensorflow-gpu==2.9.0`}
                    language="bash"
                    id="deps"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">4. Download Pre-trained Models</h4>
                  <CodeBlock 
                    code={`python scripts/download_models.py
# Or manually download from:
# https://github.com/cyberguard-ai/models/releases/latest`}
                    language="bash"
                    id="models"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">5. Run the Flask Application</h4>
                  <CodeBlock 
                    code={`export FLASK_APP=app.py
export FLASK_ENV=development
flask run --host=0.0.0.0 --port=5000`}
                    language="bash"
                    id="flask"
                  />
                </div>

                <Alert>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <AlertDescription>
                    The application should now be running at <code>http://localhost:5000</code>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  Project Structure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock 
                  code={`cyberguard-ai/
├── app.py                 # Flask application entry point
├── models/
│   ├── mobilenet_model.h5 # Pre-trained MobileNetV2 model
│   └── fcnn_classifier.h5 # Custom classification layers
├── src/
│   ├── analyzer/          # Static and dynamic analysis modules
│   ├── ml/               # Machine learning pipeline
│   ├── utils/            # Utility functions
│   └── api/              # API route handlers
├── data/
│   ├── samples/          # Sample DLL files for testing
│   ├── datasets/         # Training datasets
│   └── features/         # Extracted feature sets
├── scripts/
│   ├── train_model.py    # Model training script
│   ├── preprocess.py     # Data preprocessing
│   └── evaluate.py       # Model evaluation
├── tests/                # Unit and integration tests
├── docs/                 # Documentation files
├── requirements.txt      # Python dependencies
└── README.md            # Project README`}
                  language="text"
                  id="structure"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* API Reference */}
          <TabsContent value="api" className="space-y-8">
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Code className="mr-2 h-5 w-5" />
                  API Endpoints
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg flex items-center">
                    <Badge className="mr-2 bg-green-500/10 text-green-500">POST</Badge>
                    /api/upload
                  </h4>
                  <p className="text-muted-foreground">Upload and analyze a DLL file for malware detection.</p>
                  
                  <div className="space-y-2">
                    <h5 className="font-medium">Request:</h5>
                    <CodeBlock 
                      code={`curl -X POST http://localhost:5000/api/upload \\
  -F "file=@sample.dll" \\
  -H "Content-Type: multipart/form-data"`}
                      language="bash"
                      id="upload-curl"
                    />
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-medium">Response:</h5>
                    <CodeBlock 
                      code={`{
  "success": true,
  "filename": "sample.dll",
  "filesize": 1024576,
  "scan_id": "uuid-scan-id",
  "result": {
    "classification": "malicious",
    "confidence": 0.952,
    "scan_time": 1.23,
    "threats": ["DLL Injection", "Process Hollowing"],
    "static_analysis": {
      "pe_entropy": 7.8,
      "imports_count": 45,
      "exports_count": 12,
      "suspicious_strings": 8
    },
    "dynamic_analysis": {
      "api_calls": 127,
      "network_connections": 3,
      "file_operations": 15,
      "registry_changes": 7
    }
  }
}`}
                      language="json"
                      id="upload-response"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg flex items-center">
                    <Badge className="mr-2 bg-blue-500/10 text-blue-500">GET</Badge>
                    /api/scan/{'{scan_id}'}
                  </h4>
                  <p className="text-muted-foreground">Retrieve scan results by scan ID.</p>
                  
                  <CodeBlock 
                    code={`curl -X GET http://localhost:5000/api/scan/uuid-scan-id`}
                    language="bash"
                    id="scan-curl"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg flex items-center">
                    <Badge className="mr-2 bg-blue-500/10 text-blue-500">GET</Badge>
                    /api/stats
                  </h4>
                  <p className="text-muted-foreground">Get system statistics and model performance metrics.</p>
                  
                  <CodeBlock 
                    code={`{
  "total_scans": 15420,
  "malware_detected": 1834,
  "clean_files": 13586,
  "average_scan_time": 1.45,
  "model_accuracy": 0.952,
  "last_updated": "2024-01-15T10:30:00Z"
}`}
                    language="json"
                    id="stats-response"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="cyber-border">
              <CardHeader>
                <CardTitle>Python SDK Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock 
                  code={`import requests
import json

class CyberGuardAPI:
    def __init__(self, base_url="http://localhost:5000"):
        self.base_url = base_url
    
    def scan_file(self, file_path):
        """Upload and scan a DLL file"""
        with open(file_path, 'rb') as f:
            files = {'file': f}
            response = requests.post(f"{self.base_url}/api/upload", files=files)
        return response.json()
    
    def get_scan_result(self, scan_id):
        """Get scan results by ID"""
        response = requests.get(f"{self.base_url}/api/scan/{scan_id}")
        return response.json()

# Usage example
api = CyberGuardAPI()
result = api.scan_file("suspicious.dll")
print(f"Classification: {result['result']['classification']}")
print(f"Confidence: {result['result']['confidence']:.2%}")`}
                  language="python"
                  id="python-sdk"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dataset Info */}
          <TabsContent value="dataset" className="space-y-8">
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="mr-2 h-5 w-5" />
                  Dataset Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg text-primary">Malicious Samples</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Total Files:</span>
                        <Badge variant="destructive">5,000</Badge>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Trojan DLLs:</span>
                        <span>1,850</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Backdoor DLLs:</span>
                        <span>1,200</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Rootkit DLLs:</span>
                        <span>950</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Other Malware:</span>
                        <span>1,000</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg text-primary">Benign Samples</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Total Files:</span>
                        <Badge variant="secondary">5,000</Badge>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>System DLLs:</span>
                        <span>2,500</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Application DLLs:</span>
                        <span>1,800</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/30 rounded">
                        <span>Library DLLs:</span>
                        <span>700</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Dataset Sources</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>VirusTotal:</strong> Verified malware samples with community consensus</li>
                    <li>• <strong>Malware Bazaar:</strong> Fresh malware samples from security researchers</li>
                    <li>• <strong>Windows SDK:</strong> Legitimate system DLL files</li>
                    <li>• <strong>Open Source Projects:</strong> Verified clean application DLLs</li>
                    <li>• <strong>Enterprise Software:</strong> Commercial application DLL libraries</li>
                  </ul>
                </div>

                <Alert>
                  <Download className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Dataset Access:</strong> The full dataset is available for academic research. 
                    Contact us at research@cyberguard.ai with your institutional affiliation.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Feature Extraction</h4>
                  <CodeBlock 
                    code={`# Static Features (87 dimensions)
- PE Header Information (15 features)
- Import/Export Tables (25 features)  
- Section Information (20 features)
- String Analysis (12 features)
- Entropy Calculations (8 features)
- File Metadata (7 features)

# Dynamic Features (64 dimensions)
- API Call Patterns (25 features)
- Network Activity (15 features)
- File System Operations (12 features)
- Registry Modifications (8 features)
- Process Interactions (4 features)

# Total Feature Vector: 151 dimensions`}
                    language="text"
                    id="features"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Training */}
          <TabsContent value="training" className="space-y-8">
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Terminal className="mr-2 h-5 w-5" />
                  Model Training
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Training Script</h4>
                  <CodeBlock 
                    code={`python scripts/train_model.py \\
  --dataset_path data/datasets/malware_dataset.json \\
  --model_output models/ \\
  --epochs 100 \\
  --batch_size 32 \\
  --learning_rate 0.001 \\
  --validation_split 0.2 \\
  --use_gpu true`}
                    language="bash"
                    id="train-script"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Custom Training Configuration</h4>
                  <CodeBlock 
                    code={`import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model

def create_model(input_shape=(224, 224, 3), num_classes=1):
    # Load pre-trained MobileNetV2
    base_model = MobileNetV2(
        weights='imagenet',
        include_top=False,
        input_shape=input_shape
    )
    
    # Freeze base model layers
    base_model.trainable = False
    
    # Add custom classification layers
    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dense(512, activation='relu')(x)
    x = Dropout(0.5)(x)
    x = Dense(256, activation='relu')(x)
    x = Dropout(0.3)(x)
    x = Dense(128, activation='relu')(x)
    predictions = Dense(num_classes, activation='sigmoid')(x)
    
    model = Model(inputs=base_model.input, outputs=predictions)
    
    # Compile model
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss='binary_crossentropy',
        metrics=['accuracy', 'precision', 'recall']
    )
    
    return model

# Usage
model = create_model()
model.summary()`}
                    language="python"
                    id="model-code"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Training Configuration</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h5 className="font-medium">Hyperparameters</h5>
                      <div className="text-sm space-y-1 text-muted-foreground">
                        <p>• Learning Rate: 0.001</p>
                        <p>• Batch Size: 32</p>
                        <p>• Epochs: 100</p>
                        <p>• Early Stopping: Patience 10</p>
                        <p>• Weight Decay: 1e-4</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-medium">Data Augmentation</h5>
                      <div className="text-sm space-y-1 text-muted-foreground">
                        <p>• Random Rotation: ±15°</p>
                        <p>• Random Zoom: 0.1</p>
                        <p>• Horizontal Flip: True</p>
                        <p>• Brightness: ±0.2</p>
                        <p>• Contrast: ±0.2</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="cyber-border">
              <CardHeader>
                <CardTitle>Model Evaluation</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock 
                  code={`python scripts/evaluate.py \\
  --model_path models/mobilenet_model.h5 \\
  --test_data data/test_set.json \\
  --output_report evaluation_report.json

# Example output:
{
  "accuracy": 0.952,
  "precision": 0.948,
  "recall": 0.961,
  "f1_score": 0.954,
  "auc_roc": 0.987,
  "confusion_matrix": {
    "true_positive": 961,
    "true_negative": 948,
    "false_positive": 52,
    "false_negative": 39
  },
  "per_class_metrics": {
    "malicious": {"precision": 0.948, "recall": 0.961, "f1": 0.954},
    "benign": {"precision": 0.956, "recall": 0.948, "f1": 0.952}
  }
}`}
                  language="bash"
                  id="evaluate"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deployment */}
          <TabsContent value="deployment" className="space-y-8">
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Production Deployment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Docker Deployment</h4>
                  <CodeBlock 
                    code={`# Dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "4", "app:app"]`}
                    language="dockerfile"
                    id="dockerfile"
                  />
                  
                  <CodeBlock 
                    code={`# Build and run
docker build -t cyberguard-ai .
docker run -p 5000:5000 -e FLASK_ENV=production cyberguard-ai`}
                    language="bash"
                    id="docker-run"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Docker Compose</h4>
                  <CodeBlock 
                    code={`version: '3.8'
services:
  cyberguard-api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
      - REDIS_URL=redis://redis:6379
    depends_on:
      - redis
    volumes:
      - ./models:/app/models
      - ./logs:/app/logs
      
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
      
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - cyberguard-api`}
                    language="yaml"
                    id="docker-compose"
                  />
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Environment Variables</h4>
                  <CodeBlock 
                    code={`# .env file
FLASK_ENV=production
SECRET_KEY=your-secret-key-here
MODEL_PATH=/app/models/
MAX_FILE_SIZE=52428800
UPLOAD_FOLDER=/app/uploads/
REDIS_URL=redis://localhost:6379
LOG_LEVEL=INFO
WORKERS=4
TIMEOUT=300`}
                    language="bash"
                    id="env-vars"
                  />
                </div>

                <Alert>
                  <Settings className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Security Note:</strong> Always use HTTPS in production, implement rate limiting, 
                    and ensure file uploads are properly sanitized and scanned in isolated environments.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <Card className="cyber-border">
              <CardHeader>
                <CardTitle>Performance Optimization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <h4 className="font-semibold text-lg">Production Recommendations</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• <strong>CPU:</strong> Minimum 4 cores, 8+ cores recommended</li>
                  <li>• <strong>RAM:</strong> 8GB minimum, 16GB+ for high throughput</li>
                  <li>• <strong>GPU:</strong> Optional but recommended for faster inference</li>
                  <li>• <strong>Storage:</strong> SSD storage for model files and temporary uploads</li>
                  <li>• <strong>Load Balancer:</strong> Use nginx or HAProxy for multiple instances</li>
                  <li>• <strong>Caching:</strong> Redis for caching scan results and features</li>
                  <li>• <strong>Monitoring:</strong> Implement logging and metrics collection</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
