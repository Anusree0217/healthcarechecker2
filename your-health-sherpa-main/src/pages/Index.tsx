import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AlertCircle, Heart, Stethoscope } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Index = () => {
  const [symptoms, setSymptoms] = useState("");
  const [results, setResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return;
    
    setIsAnalyzing(true);
    // Placeholder for AI analysis - will be connected later
    setTimeout(() => {
      setResults({
        conditions: [
          { name: "Common Cold", probability: "High", description: "Viral infection of upper respiratory tract" },
          { name: "Seasonal Allergies", probability: "Medium", description: "Allergic reaction to environmental triggers" },
        ],
        advice: "Stay hydrated, get plenty of rest, and monitor your symptoms. If symptoms worsen or persist, consult a healthcare provider."
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-2">
          <Heart className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Health Sherpa</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto">
          <Stethoscope className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 text-foreground">AI-Powered Symptom Checker</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Describe your symptoms and get insights into possible health conditions with personalized advice
          </p>
          
          <Alert className="mb-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Important:</strong> This tool provides general information only and is not a substitute for professional medical advice. 
              Always consult a qualified healthcare provider for proper diagnosis and treatment.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Symptom Input Section */}
      <section className="container mx-auto px-4 pb-12">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Tell us about your symptoms</CardTitle>
              <CardDescription>
                Describe your symptoms in detail. Include when they started, severity, and any other relevant information.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Your Symptoms</Label>
                <Textarea
                  id="symptoms"
                  placeholder="Example: I've had a headache and sore throat for 2 days. Also feeling tired and have a slight fever..."
                  className="min-h-[150px]"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleAnalyze} 
                disabled={!symptoms.trim() || isAnalyzing}
                className="w-full"
                size="lg"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze Symptoms"}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          {results && (
            <div className="mt-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Possible Conditions</CardTitle>
                  <CardDescription>Based on your symptoms, here are some possible conditions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {results.conditions.map((condition: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg">{condition.name}</h3>
                        <span className={`text-sm px-2 py-1 rounded ${
                          condition.probability === "High" ? "bg-destructive/10 text-destructive" :
                          condition.probability === "Medium" ? "bg-secondary/10 text-secondary" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {condition.probability} probability
                        </span>
                      </div>
                      <p className="text-muted-foreground">{condition.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>General Advice</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{results.advice}</p>
                  <Alert className="mt-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>When to seek immediate care:</strong> If you experience severe symptoms, difficulty breathing, 
                      chest pain, confusion, or other emergency signs, seek immediate medical attention or call emergency services.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>© 2025 Health Sherpa. For informational purposes only. Not a substitute for professional medical advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
