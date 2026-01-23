import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { 
  Database, Cpu, Users, Target, BookOpen, 
  ExternalLink, ArrowRight, ChevronRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const technologies = [
  { name: "Python", category: "Backend" },
  { name: "TensorFlow/Keras", category: "Deep Learning" },
  { name: "LSTM", category: "Model" },
  { name: "GRU", category: "Model" },
  { name: "RNN", category: "Model" },
  { name: "Pandas", category: "Data" },
  { name: "NumPy", category: "Compute" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Recharts", category: "Charts" },
];

const teamMembers = [
  { name: "Team Member 1", role: "ML Engineer" },
  { name: "Team Member 2", role: "Data Analyst" },
  { name: "Team Member 3", role: "Frontend Dev" },
  { name: "Faculty Guide", role: "Mentor" },
];

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>Home</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">About</span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-3xl font-semibold">About RainPredict</h1>
            <span className="tag tag-primary">Team 4</span>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Deep learning-based rainfall prediction system using LSTM, GRU, and RNN models 
            trained on Indian Meteorological Department data.
          </p>
        </div>

        {/* Problem Statement */}
        <div className="tech-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold">Problem Statement</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed max-w-4xl">
            Accurate rainfall prediction is crucial for agriculture, water resource management, 
            and disaster preparedness in India. Traditional forecasting methods often lack precision 
            for localized short-term predictions. This project addresses this gap by implementing 
            deep learning models that learn complex temporal patterns from historical meteorological 
            data to provide reliable rainfall forecasts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Dataset */}
          <div className="tech-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Database className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">Dataset</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Historical data from Indian Meteorological Department (IMD)
            </p>
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 rounded-md bg-muted/50">
                <p className="data-label">Period</p>
                <p className="font-semibold">1990 - 2023</p>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <p className="data-label">Samples</p>
                <p className="font-semibold">10,000+</p>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <p className="data-label">Features</p>
                <p className="font-semibold">8 params</p>
              </div>
              <div className="p-3 rounded-md bg-muted/50">
                <p className="data-label">Cities</p>
                <p className="font-semibold">10</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Input Features</p>
              <div className="flex flex-wrap gap-2">
                {["Temp", "Humidity", "Wind", "Pressure", "Cloud Cover", "Dew Point", "Hist. Rainfall"].map((f) => (
                  <span key={f} className="tag">{f}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="tech-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-md bg-accent/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <h2 className="text-xl font-semibold">Applications</h2>
            </div>
            <div className="space-y-3">
              {[
                { title: "Agriculture", desc: "Plan irrigation, sowing, and harvesting cycles" },
                { title: "Disaster Management", desc: "Early flood warnings and preparedness" },
                { title: "Water Resources", desc: "Dam and reservoir management" },
                { title: "Climate Research", desc: "Pattern analysis and trend studies" },
              ].map((item, i) => (
                <div key={item.title} className="flex items-start gap-3 py-2.5 border-b border-border/50 last:border-0">
                  <span className="w-6 h-6 rounded bg-accent/10 text-accent flex items-center justify-center text-xs font-medium shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technologies */}
        <div className="tech-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
              <Cpu className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold">Tech Stack</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span key={tech.name} className="tag">
                {tech.name}
                <span className="text-muted-foreground ml-1">• {tech.category}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="tech-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold">Project Team</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="p-4 rounded-md bg-muted/30 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-semibold">{member.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <p className="font-medium text-sm">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary/5 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Ready to try the prediction system?</h3>
            <p className="text-sm text-muted-foreground">
              Enter meteorological data and see deep learning predictions in action.
            </p>
          </div>
          <Link to="/predict">
            <Button className="btn-gradient px-6 py-5 rounded-md gap-2">
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default About;
