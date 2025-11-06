'use client';

import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

interface DataVisualizationProps {
  type: 'line' | 'bar' | 'pie';
  data: ChartData[];
  title?: string;
  colors?: string[];
}

const COLORS = [
  'rgb(79, 70, 229)',
  'rgb(147, 51, 234)',
  'rgb(6, 182, 212)',
  'rgb(34, 197, 94)',
  'rgb(234, 179, 8)',
];

export default function DataVisualization({
  type,
  data,
  title,
  colors = COLORS,
}: DataVisualizationProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <motion.div
      className="bg-card p-6 rounded-lg shadow-custom-md border border-border"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {title && (
        <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>
      )}

      <ResponsiveContainer width="100%" height={300}>
        {type === 'line' && (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
            <XAxis dataKey="name" stroke="rgb(var(--muted-foreground))" />
            <YAxis stroke="rgb(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(var(--card))',
                border: '1px solid rgb(var(--border))',
                borderRadius: '0.5rem',
                color: 'rgb(var(--foreground))',
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={colors[0]}
              strokeWidth={3}
              dot={{ fill: colors[0], r: 5 }}
              activeDot={{ r: 8 }}
              animationDuration={1000}
            />
          </LineChart>
        )}

        {type === 'bar' && (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
            <XAxis dataKey="name" stroke="rgb(var(--muted-foreground))" />
            <YAxis stroke="rgb(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(var(--card))',
                border: '1px solid rgb(var(--border))',
                borderRadius: '0.5rem',
                color: 'rgb(var(--foreground))',
              }}
            />
            <Bar
              dataKey="value"
              fill={colors[0]}
              radius={[8, 8, 0, 0]}
              animationDuration={1000}
            />
          </BarChart>
        )}

        {type === 'pie' && (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              animationDuration={1000}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(var(--card))',
                border: '1px solid rgb(var(--border))',
                borderRadius: '0.5rem',
                color: 'rgb(var(--foreground))',
              }}
            />
          </PieChart>
        )}
      </ResponsiveContainer>
    </motion.div>
  );
}
