import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CloudRain, Thermometer, Droplets, Wind, MapPin, Calendar, 
  Loader2, CheckCircle, AlertCircle, Info
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

const models = [
  { id: "lstm", name: "LSTM", description: "Best for long-term patterns" },
  { id: "gru", name: "GRU", description: "Faster, fewer parameters" },
  { id: "rnn", name: "RNN", description: "Sequential processing" },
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
    // Validate inputs
    if (!formData.temperature || !formData.humidity || !formData.windSpeed) {
      toast({
        title: "Missing Input",
        description: "Please fill in all required meteorological parameters.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate prediction (in real app, this would call your backend)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock prediction based on inputs
    const temp = parseFloat(formData.temperature);
    const humidity = parseFloat(formData.humidity);
    const mockPrediction = Math.max(0, (humidity * 0.3) + (100 - temp) * 0.2 + Math.random() * 20);
    
    setPrediction(Math.round(mockPrediction * 10) / 10);
    setIsLoading(false);
    
    toast({
      title: "Prediction Complete",
      description: `${models.find(m => m.id === selectedModel)?.name} model has generated the forecast.`,
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl font-bold mb-4">
            Rainfall Prediction Dashboard
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Enter meteorological parameters to get AI-powered rainfall predictions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <CloudRain className="h-5 w-5 text-primary" />
                Input Parameters
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Temperature */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-primary" />
                    Temperature (°C)
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Average air temperature in Celsius</p>
                      </TooltipContent>
                    </Tooltip>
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
                  <Label className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-primary" />
                    Humidity (%)
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Relative humidity percentage</p>
                      </TooltipContent>
                    </Tooltip>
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
                  <Label className="flex items-center gap-2">
                    <Wind className="h-4 w-4 text-primary" />
                    Wind Speed (km/h)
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
                  <Label className="flex items-center gap-2">
                    Pressure (hPa)
                  </Label>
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
                  <Label>Cloud Cover (%)</Label>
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
                  <Label className="flex items-center gap-2">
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
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Prediction Date
                  </Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Model Selection */}
                <div className="space-y-2">
                  <Label>Deep Learning Model</Label>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger className="input-field">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {models.map(model => (
                        <SelectItem key={model.id} value={model.id}>
                          <div className="flex flex-col">
                            <span className="font-medium">{model.name}</span>
                            <span className="text-xs text-muted-foreground">{model.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handlePredict}
                disabled={isLoading}
                className="btn-gradient w-full mt-8 py-6 text-lg rounded-xl"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CloudRain className="h-5 w-5 mr-2" />
                    Predict Rainfall
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Prediction Result */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card p-8 text-center sticky top-24">
              <h2 className="font-display text-xl font-semibold mb-6">
                Prediction Result
              </h2>

              {prediction !== null ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                    <div className="text-center">
                      <span className="text-4xl font-display font-bold text-primary">
                        {prediction}
                      </span>
                      <span className="block text-sm text-muted-foreground">mm</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-accent">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Prediction Complete</span>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground mb-2">Model Used</p>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {models.find(m => m.id === selectedModel)?.name}
                    </span>
                  </div>

                  <div className="pt-4">
                    <p className="text-sm text-muted-foreground mb-2">Rainfall Category</p>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      prediction < 10 ? "bg-accent/10 text-accent" :
                      prediction < 30 ? "bg-primary/10 text-primary" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      {prediction < 10 ? "Light" : prediction < 30 ? "Moderate" : "Heavy"}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div className="text-muted-foreground py-12">
                  <CloudRain className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p>Enter parameters and click predict to see results</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default PredictDashboard;
