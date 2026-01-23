import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChevronRight } from "lucide-react";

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
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>Home</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Analytics</span>
          </div>
          <h1 className="text-3xl font-semibold mb-2">Visualization & Analytics</h1>
          <p className="text-muted-foreground">
            Predicted vs actual rainfall data and model performance metrics
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Data Points", value: "10,000+", sub: "Training samples" },
            { label: "Time Range", value: "33 yrs", sub: "1990-2023" },
            { label: "Best Model", value: "LSTM", sub: "R² = 0.94" },
            { label: "Avg Accuracy", value: "94.2%", sub: "Test set" },
          ].map((stat) => (
            <div key={stat.label} className="tech-card p-5">
              <p className="data-label mb-1">{stat.label}</p>
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Time Series Chart */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="tech-card p-6 mb-6"
        >
          <div className="mb-4">
            <h2 className="text-lg font-semibold">Predicted vs Actual Rainfall (2024)</h2>
            <p className="text-sm text-muted-foreground">Monthly rainfall in millimeters</p>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(195, 70%, 42%)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="hsl(195, 70%, 42%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" vertical={false} />
                <XAxis dataKey="date" stroke="hsl(220, 10%, 45%)" fontSize={12} tickLine={false} />
                <YAxis stroke="hsl(220, 10%, 45%)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(0, 0%, 100%)", 
                    border: "1px solid hsl(220, 15%, 88%)",
                    borderRadius: "6px",
                    fontSize: "12px"
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="hsl(195, 70%, 42%)" 
                  fill="url(#actualGradient)"
                  strokeWidth={2}
                  name="Actual"
                />
                <Line 
                  type="monotone" 
                  dataKey="lstm" 
                  stroke="hsl(155, 55%, 42%)" 
                  strokeWidth={2}
                  dot={false}
                  name="LSTM"
                />
                <Line 
                  type="monotone" 
                  dataKey="gru" 
                  stroke="hsl(280, 50%, 55%)" 
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="4 4"
                  name="GRU"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Model Comparison Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="tech-card p-6"
          >
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Error Metrics</h2>
              <p className="text-sm text-muted-foreground">Lower is better</p>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modelComparisonData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" horizontal={false} />
                  <XAxis type="number" stroke="hsl(220, 10%, 45%)" fontSize={12} tickLine={false} />
                  <YAxis dataKey="metric" type="category" stroke="hsl(220, 10%, 45%)" fontSize={12} width={50} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(0, 0%, 100%)", 
                      border: "1px solid hsl(220, 15%, 88%)",
                      borderRadius: "6px",
                      fontSize: "12px"
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="lstm" fill="hsl(195, 70%, 42%)" name="LSTM" radius={[0, 3, 3, 0]} />
                  <Bar dataKey="gru" fill="hsl(155, 55%, 42%)" name="GRU" radius={[0, 3, 3, 0]} />
                  <Bar dataKey="rnn" fill="hsl(280, 50%, 55%)" name="RNN" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* R² Score Chart */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="tech-card p-6"
          >
            <div className="mb-4">
              <h2 className="text-lg font-semibold">R² Score</h2>
              <p className="text-sm text-muted-foreground">Coefficient of Determination (higher is better)</p>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={r2Data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" vertical={false} />
                  <XAxis dataKey="model" stroke="hsl(220, 10%, 45%)" fontSize={12} tickLine={false} />
                  <YAxis stroke="hsl(220, 10%, 45%)" fontSize={12} domain={[0, 1]} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(0, 0%, 100%)", 
                      border: "1px solid hsl(220, 15%, 88%)",
                      borderRadius: "6px",
                      fontSize: "12px"
                    }} 
                    formatter={(value: number) => [value.toFixed(2), "R²"]}
                  />
                  <Bar 
                    dataKey="r2" 
                    fill="hsl(195, 70%, 42%)" 
                    radius={[3, 3, 0, 0]}
                    name="R² Score"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Analytics;
