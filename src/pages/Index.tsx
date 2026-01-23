import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Activity, Layers, TrendingUp, Users, Leaf, Shield, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import heroRainfall from "@/assets/hero-rainfall.jpg";
const models = [
  {
    id: "lstm",
    name: "LSTM",
    fullName: "Long Short-Term Memory",
    accuracy: "94.2%",
    description: "Captures long-range temporal dependencies in sequential data. Best for patterns spanning multiple time steps."
  },
  {
    id: "gru",
    name: "GRU", 
    fullName: "Gated Recurrent Unit",
    accuracy: "93.8%",
    description: "Efficient architecture with fewer parameters. Faster training while maintaining competitive accuracy."
  },
  {
    id: "rnn",
    name: "RNN",
    fullName: "Recurrent Neural Network",
    accuracy: "91.5%",
    description: "Foundation architecture for sequential processing. Effective baseline for time-series prediction."
  }
];

const stakeholders = [
  { icon: Leaf, title: "Agriculture", desc: "Optimize irrigation scheduling and crop planning" },
  { icon: Shield, title: "Disaster Management", desc: "Early warning systems for flood preparedness" },
  { icon: TrendingUp, title: "Research", desc: "Climate pattern analysis and modeling" },
  { icon: GraduationCap, title: "Education", desc: "Practical ML application demonstration" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section - Clean, asymmetric */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroRainfall} 
            alt="Rainfall background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        </div>
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="max-w-xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="tag tag-primary mb-6">
                  <Activity className="h-3 w-3" />
                  Deep Learning Application
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] mb-6"
              >
                Rainfall Prediction
                <br />
                <span className="text-primary">Using Neural Networks</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-muted-foreground mb-8 leading-relaxed"
              >
                Forecasting rainfall with LSTM, GRU, and RNN models trained on 
                Indian Meteorological Department data. Built for agriculture, 
                disaster management, and climate research.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <Link to="/predict">
                  <Button className="btn-gradient px-6 py-5 text-base rounded-md gap-2">
                    Start Prediction
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/models">
                  <Button variant="outline" className="px-6 py-5 text-base rounded-md">
                    View Models
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* Right - Stats/metrics */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="tech-card p-6 col-span-2">
                  <p className="data-label mb-1">Dataset Source</p>
                  <p className="text-xl font-semibold">Indian Meteorological Department</p>
                  <p className="text-sm text-muted-foreground mt-1">Historical weather data for model training</p>
                </div>
                <div className="tech-card p-6">
                  <p className="data-label mb-1">Models</p>
                  <p className="data-value">3</p>
                  <p className="text-sm text-muted-foreground">LSTM, GRU, RNN</p>
                </div>
                <div className="tech-card p-6">
                  <p className="data-label mb-1">Best Accuracy</p>
                  <p className="data-value text-primary">94.2%</p>
                  <p className="text-sm text-muted-foreground">LSTM Model</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12">
            <p className="section-header">Deep Learning Models</p>
            <h2 className="text-3xl font-semibold">
              Three architectures, one goal
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {models.map((model, index) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="tech-card p-6 group hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{model.name}</h3>
                    <p className="text-sm text-muted-foreground">{model.fullName}</p>
                  </div>
                  <span className="tag tag-primary mono">{model.accuracy}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {model.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-header">Applications</p>
              <h2 className="text-3xl font-semibold mb-4">
                Who benefits from accurate rainfall prediction?
              </h2>
              <p className="text-muted-foreground mb-8">
                Our system serves diverse stakeholders who depend on weather forecasting
                for critical decision-making.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {stakeholders.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-3 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-0.5">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="tech-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Layers className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold">Input Parameters</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Temperature", unit: "°C", range: "15 - 45" },
                  { label: "Humidity", unit: "%", range: "20 - 100" },
                  { label: "Wind Speed", unit: "km/h", range: "0 - 80" },
                  { label: "Pressure", unit: "hPa", range: "980 - 1040" },
                  { label: "Cloud Cover", unit: "%", range: "0 - 100" },
                ].map((param) => (
                  <div key={param.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <span className="font-medium">{param.label}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground mono">{param.range}</span>
                      <span className="tag">{param.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Ready to make a prediction?
              </h2>
              <p className="text-muted-foreground">
                Enter meteorological data and get instant rainfall forecasts.
              </p>
            </div>
            <Link to="/predict">
              <Button className="btn-gradient px-8 py-5 text-base rounded-md gap-2">
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
