import { Activity, Github, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
                <Activity className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <span className="font-semibold">RainPredict</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Deep learning-based rainfall prediction using LSTM, GRU, and RNN models 
              trained on Indian Meteorological Department data.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-medium mb-3">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/predict" className="text-muted-foreground hover:text-foreground transition-colors">
                  Prediction Dashboard
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="text-muted-foreground hover:text-foreground transition-colors">
                  Analytics
                </Link>
              </li>
              <li>
                <Link to="/models" className="text-muted-foreground hover:text-foreground transition-colors">
                  Model Performance
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-medium mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://mausam.imd.gov.in/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                >
                  IMD Website <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                >
                  <Github className="h-3.5 w-3.5" /> Source Code
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © 2024 RainPredict — Team 4, Final Year Engineering Project
          </p>
          <p className="text-xs text-muted-foreground">
            Built with React, TensorFlow/Keras
          </p>
        </div>
      </div>
    </footer>
  );
}
