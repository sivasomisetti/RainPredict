import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Thermometer, Droplets, Wind, MapPin, Calendar, 
  Loader2, CheckCircle, AlertCircle, Info, Activity, ChevronRight
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

const models = [
  { id: "lstm", name: "LSTM", accuracy: "94.2%" },
  { id: "gru", name: "GRU", accuracy: "93.8%" },
  { id: "rnn", name: "RNN", accuracy: "91.5%" },
];

const locations = [
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", 
  "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Lucknow"
];

const PredictDashboard = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState("lstm");
  
  const [formData, setFormData] = useState({
    temperature: "",
    humidity: "",
    windSpeed: "",
    pressure: "",
    cloudCover: "",
    location: "",
    date: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePredict = async () => {
    if (!formData.temperature || !formData.humidity || !formData.windSpeed) {
      toast({
        title: "Missing Input",
        description: "Please fill in all required parameters (Temperature, Humidity, Wind Speed).",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate prediction
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const temp = parseFloat(formData.temperature);
    const humidity = parseFloat(formData.humidity);
    const mockPrediction = Math.max(0, (humidity * 0.3) + (100 - temp) * 0.2 + Math.random() * 20);
    
    setPrediction(Math.round(mockPrediction * 10) / 10);
    setIsLoading(false);
    
    toast({
      title: "Prediction Complete",
      description: `${models.find(m => m.id === selectedModel)?.name} model forecast generated.`,
    });
  };

  const getRainfallCategory = (mm: number) => {
    if (mm < 10) return { label: "Light", color: "text-accent" };
    if (mm < 30) return { label: "Moderate", color: "text-primary" };
    return { label: "Heavy", color: "text-destructive" };
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>Home</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Prediction Dashboard</span>
          </div>
          <h1 className="text-3xl font-semibold">Rainfall Prediction</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Model Selection */}
            <div className="tech-card p-6">
              <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
                Select Model
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {models.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model.id)}
                    className={`p-4 rounded-lg border text-left transition-all ${
                      selectedModel === model.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="font-semibold">{model.name}</div>
                    <div className="text-sm text-muted-foreground mono">{model.accuracy}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Parameters */}
            <div className="tech-card p-6">
              <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
                Meteorological Parameters
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                {/* Temperature */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm">
                    <Thermometer className="h-4 w-4 text-primary" />
                    Temperature (°C)
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="e.g., 28"
                    value={formData.temperature}
                    onChange={(e) => handleInputChange("temperature", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Humidity */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm">
                    <Droplets className="h-4 w-4 text-primary" />
                    Humidity (%)
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="e.g., 75"
                    value={formData.humidity}
                    onChange={(e) => handleInputChange("humidity", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Wind Speed */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm">
                    <Wind className="h-4 w-4 text-primary" />
                    Wind Speed (km/h)
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="e.g., 15"
                    value={formData.windSpeed}
                    onChange={(e) => handleInputChange("windSpeed", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Pressure */}
                <div className="space-y-2">
                  <Label className="text-sm">Pressure (hPa)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 1013"
                    value={formData.pressure}
                    onChange={(e) => handleInputChange("pressure", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Cloud Cover */}
                <div className="space-y-2">
                  <Label className="text-sm">Cloud Cover (%)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 60"
                    value={formData.cloudCover}
                    onChange={(e) => handleInputChange("cloudCover", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    Location
                  </Label>
                  <Select value={formData.location} onValueChange={(v) => handleInputChange("location", v)}>
                    <SelectTrigger className="input-field">
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(loc => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div className="space-y-2 md:col-span-2">
                  <Label className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    Prediction Date
                  </Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="input-field max-w-xs"
                  />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <Button 
                  onClick={handlePredict}
                  disabled={isLoading}
                  className="btn-gradient w-full md:w-auto px-8 py-5 rounded-md"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Activity className="h-4 w-4 mr-2" />
                      Generate Prediction
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="tech-card p-6">
              <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">
                Prediction Result
              </h2>

              {prediction !== null ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center py-6 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Predicted Rainfall</p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-5xl font-semibold text-primary mono">
                        {prediction}
                      </span>
                      <span className="text-xl text-muted-foreground">mm</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="text-sm text-muted-foreground">Model</span>
                      <span className="font-medium">{models.find(m => m.id === selectedModel)?.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="text-sm text-muted-foreground">Category</span>
                      <span className={`font-medium ${getRainfallCategory(prediction).color}`}>
                        {getRainfallCategory(prediction).label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <span className="flex items-center gap-1.5 text-accent font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Complete
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Activity className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p className="text-sm">
                    Fill in the parameters and click "Generate Prediction" to see results
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PredictDashboard;
