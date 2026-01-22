import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Cloud, Database, Cpu, BarChart3, Droplets, Thermometer, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import heroImage from "@/assets/hero-rainfall.jpg";

const features = [
  {
    icon: Cpu,
    title: "LSTM Model",
    description: "Long Short-Term Memory networks capture long-range temporal dependencies in rainfall patterns."
  },
  {
    icon: Database,
    title: "GRU Model", 
    description: "Gated Recurrent Units offer efficient learning with fewer parameters for faster predictions."
  },
  {
    icon: BarChart3,
    title: "RNN Model",
    description: "Recurrent Neural Networks process sequential meteorological data for pattern recognition."
  }
];

const dataInputs = [
  { icon: Thermometer, label: "Temperature", value: "°C" },
  { icon: Droplets, label: "Humidity", value: "%" },
  { icon: Wind, label: "Wind Speed", value: "km/h" },
  { icon: Cloud, label: "Cloud Cover", value: "%" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="AI Rainfall Prediction" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Cloud className="h-4 w-4" />
                AI-Powered Weather Intelligence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              Predict Rainfall with{" "}
              <span className="gradient-text">Deep Learning</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
              Harness the power of LSTM, GRU, and RNN models trained on 
              Indian Meteorological Department data to forecast rainfall 
              with precision for agriculture, disaster management, and research.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/predict">
                <Button size="lg" className="btn-gradient rounded-full px-8 py-6 text-lg gap-2">
                  Start Prediction
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Animated Weather Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 opacity-20"
        >
          <Cloud className="h-24 w-24 text-primary" />
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-20 opacity-15"
        >
          <Droplets className="h-32 w-32 text-accent" />
        </motion.div>
      </section>

      {/* Data Inputs Preview */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {dataInputs.map((input, index) => (
              <motion.div
                key={input.label}
                variants={itemVariants}
                className="glass-card p-6 text-center group hover:border-primary/30 transition-all"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-3 group-hover:scale-110 transition-transform">
                  <input.icon className="h-6 w-6" />
                </div>
                <h4 className="font-medium text-foreground">{input.label}</h4>
                <p className="text-sm text-muted-foreground">{input.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Models Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Powered by Deep Learning
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our application leverages three state-of-the-art neural network architectures
              for accurate rainfall prediction.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="metric-card text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Who Benefits?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our rainfall prediction system serves diverse stakeholders across sectors.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Farmers", desc: "Plan irrigation and crop cycles" },
              { title: "Disaster Management", desc: "Prepare for flood events" },
              { title: "Researchers", desc: "Analyze climate patterns" },
              { title: "Students", desc: "Learn ML applications" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="glass-card p-6 text-center"
              >
                <h4 className="font-display font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Ready to Predict Rainfall?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Enter meteorological parameters and get instant predictions 
                powered by our trained deep learning models.
              </p>
              <Link to="/predict">
                <Button size="lg" className="btn-gradient rounded-full px-8 gap-2">
                  Go to Dashboard
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
