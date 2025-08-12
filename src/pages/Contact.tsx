
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Github, 
  Linkedin, 
  MapPin, 
  Phone,
  Send,
  User,
  MessageSquare,
  ExternalLink,
  BookOpen,
  Users,
  Award
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real application, you would send this data to your backend
    console.log("Form submitted:", formData);
    
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. We'll get back to you soon.",
    });
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Get In Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about our research, want to collaborate, or need support? 
            We'd love to hear from you and discuss cybersecurity innovations.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="cyber-border">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="cyber-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="cyber-border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="cyber-border"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about your inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="min-h-[120px] cyber-border"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full cyber-glow">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Research Team */}
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Research Team
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Dr. Alex Chen</h4>
                    <p className="text-sm text-muted-foreground">Principal Researcher</p>
                    <p className="text-sm text-muted-foreground">AI & Cybersecurity</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Sarah Rodriguez</h4>
                    <p className="text-sm text-muted-foreground">ML Engineer</p>
                    <p className="text-sm text-muted-foreground">Deep Learning Specialist</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Mike Johnson</h4>
                    <p className="text-sm text-muted-foreground">Security Analyst</p>
                    <p className="text-sm text-muted-foreground">Malware Research</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Details */}
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">research@cyberguard.ai</p>
                    <p className="text-sm text-muted-foreground">General inquiries</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">support@cyberguard.ai</p>
                    <p className="text-sm text-muted-foreground">Technical support</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Cybersecurity Research Lab</p>
                    <p className="text-sm text-muted-foreground">
                      University of Technology<br />
                      Computer Science Department
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle>Connect With Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3">
                  <Button variant="outline" className="justify-start h-12" asChild>
                    <a href="https://github.com/cyberguard-ai" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-3 h-5 w-5" />
                      <div className="text-left">
                        <div className="font-medium">GitHub Repository</div>
                        <div className="text-xs text-muted-foreground">Access our open-source code</div>
                      </div>
                      <ExternalLink className="ml-auto h-4 w-4" />
                    </a>
                  </Button>

                  <Button variant="outline" className="justify-start h-12" asChild>
                    <a href="https://linkedin.com/company/cyberguard-ai" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="mr-3 h-5 w-5" />
                      <div className="text-left">
                        <div className="font-medium">LinkedIn</div>
                        <div className="text-xs text-muted-foreground">Professional updates & networking</div>
                      </div>
                      <ExternalLink className="ml-auto h-4 w-4" />
                    </a>
                  </Button>

                  <Button variant="outline" className="justify-start h-12" asChild>
                    <a href="https://arxiv.org/search/cyberguard" target="_blank" rel="noopener noreferrer">
                      <BookOpen className="mr-3 h-5 w-5" />
                      <div className="text-left">
                        <div className="font-medium">Research Papers</div>
                        <div className="text-xs text-muted-foreground">Published academic work</div>
                      </div>
                      <ExternalLink className="ml-auto h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Collaboration */}
            <Card className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="mr-2 h-5 w-5" />
                  Collaboration Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <p><strong>🎓 Academic Partnerships:</strong> Joint research projects and publications</p>
                  <p><strong>🏢 Industry Collaboration:</strong> Enterprise security solutions</p>
                  <p><strong>🔬 Research Grants:</strong> Funding opportunities and proposals</p>
                  <p><strong>👥 Student Projects:</strong> Thesis supervision and internships</p>
                  <p><strong>📊 Data Sharing:</strong> Malware dataset collaboration</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
