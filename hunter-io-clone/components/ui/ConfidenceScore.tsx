'use client';

import { motion } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

interface ConfidenceScoreProps {
  score: number;
  size?: number;
  label?: string;
}

export default function ConfidenceScore({
  score,
  size = 80,
  label = 'Confidence',
}: ConfidenceScoreProps) {
  const getColor = (value: number) => {
    if (value >= 90) return 'rgb(34, 197, 94)'; // green
    if (value >= 70) return 'rgb(234, 179, 8)'; // yellow
    return 'rgb(239, 68, 68)'; // red
  };

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      <div style={{ width: size, height: size }}>
        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            pathColor: getColor(score),
            textColor: 'rgb(var(--foreground))',
            trailColor: 'rgb(var(--muted))',
            pathTransitionDuration: 1,
          })}
        />
      </div>
      {label && (
        <p className="text-sm text-muted-foreground mt-2">{label}</p>
      )}
    </motion.div>
  );
}
