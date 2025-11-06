'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export default function AnimatedCard({
  children,
  className = '',
  delay = 0,
  hover = true,
}: AnimatedCardProps) {
  return (
    <motion.div
      className={`
        bg-card text-card-foreground rounded-lg p-6 
        shadow-custom-md border border-border
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={
        hover
          ? {
              scale: 1.02,
              boxShadow: 'var(--shadow-xl)',
              transition: { duration: 0.2 },
            }
          : {}
      }
    >
      {children}
    </motion.div>
  );
}
