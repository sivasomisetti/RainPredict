import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Cpu, Database, BarChart3, Info, CheckCircle, XCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const models = [
  {
    id: "lstm",
    name: "LSTM",
    fullName: "Long Short-Term Memory",
    description: "Specialized RNN architecture with memory cells that can maintain information for long periods, ideal for capturing seasonal rainfall patterns.",
    icon: Cpu,
    metrics: { mse: 12.5, rmse: 3.54, mae: 2.8, r2: 0.94 },
    pros: ["Best long-term accuracy", "Handles seasonal patterns", "Robust to noise"],
    cons: ["Slower training", "More parameters", "Higher memory usage"],
    color: "primary",
  },
  {
    id: "gru",
    name: "GRU",
    fullName: "Gated Recurrent Unit",
    description: "Simplified variant of LSTM with fewer parameters, offering faster training while maintaining good prediction accuracy.",
    icon: Database,
    metrics: { mse: 14.2, rmse: 3.77, mae: 3.1, r2: 0.92 },
    pros: ["Faster training", "Fewer parameters", "Good accuracy"],
    cons: ["Less memory capacity", "Slightly lower R²"],
    color: "accent",
  },
  {
    id: "rnn",
    name: "RNN",
    fullName: "Recurrent Neural Network",
    description: "Basic recurrent architecture that processes sequential data, suitable for short-term rainfall prediction patterns.",
    icon: BarChart3,
    metrics: { mse: 18.7, rmse: 4.32, mae: 3.6, r2: 0.87 },
    pros: ["Simple architecture", "Fast inference", "Low resource usage"],
    cons: ["Vanishing gradients", "Limited memory", "Lower accuracy"],
    color: "secondary",
  },
];

const metricDescriptions = {
  mse: "Mean Squared Error - Average of squared differences between predicted and actual values. Lower is better.",
  rmse: "Root Mean Squared Error - Square root of MSE, in same units as rainfall (mm). Lower is better.",
  mae: "Mean Absolute Error - Average absolute difference between predicted and actual values. Lower is better.",
  r2: "R² Score - Proportion of variance explained by the model. Higher is better (max 1.0).",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const Models = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl font-bold mb-4">
            Model Performance
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compare deep learning architectures used for rainfall prediction
          </p>
        </motion.div>

        {/* Model Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-3 gap-6 mb-12"
        >
          {models.map((model) => (
            <motion.div
              key={model.id}
              variants={itemVariants}
              className="metric-card"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${model.color}/10`}>
                  <model.icon className={`h-6 w-6 text-${model.color}`} />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${model.color}/10 text-${model.color}`}>
                  {model.id === "lstm" ? "Recommended" : model.id === "gru" ? "Fast" : "Basic"}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold mb-1">{model.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{model.fullName}</p>
              <p className="text-sm text-foreground/80 mb-6">{model.description}</p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {Object.entries(model.metrics).map(([key, value]) => (
                  <div key={key} className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-xs text-muted-foreground uppercase">{key}</span>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-3 w-3 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">{metricDescriptions[key as keyof typeof metricDescriptions]}</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <span className="font-display text-lg font-semibold">
                      {typeof value === "number" && key === "r2" ? value.toFixed(2) : value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pros & Cons */}
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Advantages</p>
                  <div className="flex flex-wrap gap-1">
                    {model.pros.map((pro) => (
                      <span key={pro} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10 text-accent text-xs">
                        <CheckCircle className="h-3 w-3" />
                        {pro}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Limitations</p>
                  <div className="flex flex-wrap gap-1">
                    {model.cons.map((con) => (
                      <span key={con} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs">
                        <XCircle className="h-3 w-3" />
                        {con}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card overflow-hidden"
        >
          <div className="p-6 border-b border-border/50">
            <h2 className="font-display text-xl font-semibold">
              Detailed Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Model</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">MSE ↓</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">RMSE ↓</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">MAE ↓</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">R² ↑</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">Training Time</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">Parameters</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model, index) => (
                  <tr 
                    key={model.id} 
                    className={`border-b border-border/30 ${index === 0 ? "bg-primary/5" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <model.icon className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">{model.name}</p>
                          <p className="text-xs text-muted-foreground">{model.fullName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-mono">{model.metrics.mse}</td>
                    <td className="px-6 py-4 text-center font-mono">{model.metrics.rmse}</td>
                    <td className="px-6 py-4 text-center font-mono">{model.metrics.mae}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`font-mono font-semibold ${model.metrics.r2 >= 0.9 ? "text-accent" : ""}`}>
                        {model.metrics.r2}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-muted-foreground">
                      {model.id === "lstm" ? "~45 min" : model.id === "gru" ? "~30 min" : "~15 min"}
                    </td>
                    <td className="px-6 py-4 text-center text-muted-foreground">
                      {model.id === "lstm" ? "~500K" : model.id === "gru" ? "~380K" : "~250K"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-muted/30 text-center">
            <p className="text-sm text-muted-foreground">
              ↓ Lower is better | ↑ Higher is better | Highlighted row indicates best overall performance
            </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Models;
