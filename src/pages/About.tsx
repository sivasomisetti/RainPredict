import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { 
  CloudRain, Database, Cpu, Users, Target, BookOpen, 
  ExternalLink, Github, Linkedin, Mail 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const technologies = [
  { name: "Python", category: "Backend" },
  { name: "TensorFlow/Keras", category: "Deep Learning" },
  { name: "LSTM", category: "Model" },
  { name: "GRU", category: "Model" },
  { name: "RNN", category: "Model" },
  { name: "Pandas", category: "Data Processing" },
  { name: "NumPy", category: "Computation" },
  { name: "Matplotlib", category: "Visualization" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Recharts", category: "Charts" },
];

const teamMembers = [
  { name: "Student Name 1", role: "ML Engineer", avatar: "👨‍💻" },
  { name: "Student Name 2", role: "Data Analyst", avatar: "👩‍🔬" },
  { name: "Student Name 3", role: "Frontend Developer", avatar: "👨‍🎨" },
  { name: "Faculty Guide", role: "Project Mentor", avatar: "👨‍🏫" },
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
  visible: { opacity: 1, y: 0 }
};

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <BookOpen className="h-4 w-4" />
            Final Year Engineering Project — Team 4
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            About RainPredict
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            An AI-powered rainfall prediction system leveraging deep learning models 
            to forecast precipitation patterns using meteorological data from the 
            Indian Meteorological Department.
          </p>
        </motion.div>

        {/* Problem Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 shrink-0">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold mb-4">Problem Statement</h2>
              <p className="text-muted-foreground leading-relaxed">
                Accurate rainfall prediction is crucial for agriculture, water resource management, 
                and disaster preparedness in India. Traditional forecasting methods often lack precision 
                for localized short-term predictions. This project addresses this gap by implementing 
                deep learning models (LSTM, GRU, RNN) that learn complex temporal patterns from 
                historical meteorological data to provide reliable rainfall forecasts.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Dataset */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <h2 className="font-display text-xl font-semibold">Dataset</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Historical meteorological data sourced from the Indian Meteorological Department (IMD).
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Time Period</p>
                  <p className="font-semibold">1990 - 2023</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Data Points</p>
                  <p className="font-semibold">10,000+</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Features</p>
                  <p className="font-semibold">8 Parameters</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Locations</p>
                  <p className="font-semibold">10 Cities</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Input Features:</p>
                <div className="flex flex-wrap gap-2">
                  {["Temperature", "Humidity", "Wind Speed", "Pressure", "Cloud Cover", "Dew Point", "Historical Rainfall"].map((feature) => (
                    <span key={feature} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Use Cases */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-accent/10">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h2 className="font-display text-xl font-semibold">Use Cases & Impact</h2>
            </div>
            <div className="space-y-4">
              {[
                { title: "Agriculture", desc: "Farmers can plan irrigation, sowing, and harvesting based on predicted rainfall." },
                { title: "Disaster Management", desc: "Authorities can prepare for floods and issue early warnings." },
                { title: "Water Resources", desc: "Dam and reservoir management for optimal water distribution." },
                { title: "Research", desc: "Climate scientists can analyze rainfall patterns and trends." },
              ].map((item, index) => (
                <div key={item.title} className="flex items-start gap-3 p-4 rounded-lg bg-muted/30">
                  <span className="w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-medium shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Cpu className="h-6 w-6 text-primary" />
            </div>
            <h2 className="font-display text-xl font-semibold">Technologies Used</h2>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {technologies.map((tech) => (
              <motion.span
                key={tech.name}
                variants={itemVariants}
                className="px-4 py-2 rounded-full border border-border/50 bg-card/50 hover:bg-primary/10 hover:border-primary/30 transition-colors cursor-default"
              >
                <span className="font-medium">{tech.name}</span>
                <span className="text-xs text-muted-foreground ml-2">({tech.category})</span>
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl font-semibold mb-8">Project Team</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="glass-card p-6 text-center">
                <div className="text-4xl mb-3">{member.avatar}</div>
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-8 text-center"
        >
          <CloudRain className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="font-display text-2xl font-semibold mb-4">
            Ready to Try It Out?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-6">
            Experience our rainfall prediction system by entering meteorological 
            parameters and seeing AI predictions in action.
          </p>
          <Link to="/predict">
            <Button className="btn-gradient rounded-full px-8">
              Go to Prediction Dashboard
            </Button>
          </Link>
        </motion.div>
      </div>
    </Layout>
  );
};

export default About;
