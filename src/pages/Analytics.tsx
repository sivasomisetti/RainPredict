import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, BarChart3, GitCompare } from "lucide-react";

// Mock data for charts
const timeSeriesData = [
  { date: "Jan", actual: 45, lstm: 42, gru: 44, rnn: 40 },
  { date: "Feb", actual: 52, lstm: 50, gru: 51, rnn: 48 },
  { date: "Mar", actual: 38, lstm: 40, gru: 39, rnn: 36 },
  { date: "Apr", actual: 85, lstm: 82, gru: 80, rnn: 78 },
  { date: "May", actual: 120, lstm: 115, gru: 118, rnn: 110 },
  { date: "Jun", actual: 180, lstm: 175, gru: 178, rnn: 168 },
  { date: "Jul", actual: 250, lstm: 245, gru: 248, rnn: 235 },
  { date: "Aug", actual: 230, lstm: 225, gru: 228, rnn: 218 },
  { date: "Sep", actual: 150, lstm: 148, gru: 152, rnn: 142 },
  { date: "Oct", actual: 75, lstm: 72, gru: 74, rnn: 70 },
  { date: "Nov", actual: 30, lstm: 32, gru: 31, rnn: 28 },
  { date: "Dec", actual: 25, lstm: 27, gru: 26, rnn: 24 },
];

const modelComparisonData = [
  { metric: "MSE", lstm: 12.5, gru: 14.2, rnn: 18.7 },
  { metric: "RMSE", lstm: 3.54, gru: 3.77, rnn: 4.32 },
  { metric: "MAE", lstm: 2.8, gru: 3.1, rnn: 3.6 },
];

const r2Data = [
  { model: "LSTM", r2: 0.94 },
  { model: "GRU", r2: 0.92 },
  { model: "RNN", r2: 0.87 },
];

const Analytics = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl font-bold mb-4">
            Visualization & Analytics
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore predicted vs actual rainfall data and compare model performance metrics
          </p>
        </motion.div>

        {/* Time Series Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="chart-container mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="font-display text-xl font-semibold">
              Predicted vs Actual Rainfall (2024)
            </h2>
          </div>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(205, 85%, 45%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(205, 85%, 45%)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="lstmGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(160, 60%, 45%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(160, 60%, 45%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
                <XAxis dataKey="date" stroke="hsl(215, 15%, 50%)" />
                <YAxis stroke="hsl(215, 15%, 50%)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(0, 0%, 100%)", 
                    border: "1px solid hsl(210, 20%, 90%)",
                    borderRadius: "8px"
                  }} 
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="hsl(205, 85%, 45%)" 
                  fill="url(#actualGradient)"
                  strokeWidth={2}
                  name="Actual Rainfall"
                />
                <Line 
                  type="monotone" 
                  dataKey="lstm" 
                  stroke="hsl(160, 60%, 45%)" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(160, 60%, 45%)" }}
                  name="LSTM Prediction"
                />
                <Line 
                  type="monotone" 
                  dataKey="gru" 
                  stroke="hsl(280, 60%, 55%)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="GRU Prediction"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Model Comparison Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="chart-container"
          >
            <div className="flex items-center gap-2 mb-6">
              <GitCompare className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-semibold">
                Error Metrics Comparison
              </h2>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modelComparisonData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
                  <XAxis type="number" stroke="hsl(215, 15%, 50%)" />
                  <YAxis dataKey="metric" type="category" stroke="hsl(215, 15%, 50%)" width={60} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(0, 0%, 100%)", 
                      border: "1px solid hsl(210, 20%, 90%)",
                      borderRadius: "8px"
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="lstm" fill="hsl(205, 85%, 45%)" name="LSTM" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="gru" fill="hsl(160, 60%, 45%)" name="GRU" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="rnn" fill="hsl(280, 60%, 55%)" name="RNN" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* R² Score Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="chart-container"
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-semibold">
                R² Score (Coefficient of Determination)
              </h2>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={r2Data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
                  <XAxis dataKey="model" stroke="hsl(215, 15%, 50%)" />
                  <YAxis stroke="hsl(215, 15%, 50%)" domain={[0, 1]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(0, 0%, 100%)", 
                      border: "1px solid hsl(210, 20%, 90%)",
                      borderRadius: "8px"
                    }} 
                    formatter={(value: number) => [value.toFixed(2), "R² Score"]}
                  />
                  <Bar 
                    dataKey="r2" 
                    fill="hsl(205, 85%, 45%)" 
                    radius={[4, 4, 0, 0]}
                    name="R² Score"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Higher R² indicates better model fit (1.0 = perfect prediction)
            </p>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-4 gap-4 mt-8"
        >
          {[
            { label: "Data Points", value: "10,000+" },
            { label: "Training Period", value: "1990-2023" },
            { label: "Best Model", value: "LSTM" },
            { label: "Avg Accuracy", value: "94.2%" },
          ].map((stat, index) => (
            <div key={stat.label} className="glass-card p-6 text-center">
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="font-display text-2xl font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
};

export default Analytics;
