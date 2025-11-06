'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, Search, Zap, Database, Shield } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import { useState, useEffect } from 'react';

export default function Home() {
  const [counts, setCounts] = useState({ sources: 0, emails: 0, users: 0 });

  // Animated counter effect
  useEffect(() => {
    const targets = { sources: 300, emails: 130, users: 5 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let current = { sources: 0, emails: 0, users: 0 };
    const timer = setInterval(() => {
      current = {
        sources: Math.min(current.sources + targets.sources / steps, targets.sources),
        emails: Math.min(current.emails + targets.emails / steps, targets.emails),
        users: Math.min(current.users + targets.users / steps, targets.users),
      };
      setCounts(current);

      if (
        current.sources >= targets.sources &&
        current.emails >= targets.emails &&
        current.users >= targets.users
      ) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-foreground mb-6"
              style={{ fontFamily: 'Poppins, sans-serif' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Find and verify
              </span>
              <br />
              email addresses
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Hunter lets you find and verify professional email addresses in seconds.
              Connect with the people that matter for your business.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/signup">
                <AnimatedButton variant="gradient" size="lg">
                  <span className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Start for free
                  </span>
                </AnimatedButton>
              </Link>

              <Link href="/email-finder">
                <AnimatedButton variant="outline" size="lg">
                  <span className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Try Email Finder
                  </span>
                </AnimatedButton>
              </Link>
            </motion.div>

            <motion.p
              className="text-sm text-muted-foreground mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Free plan available. No credit card required.
            </motion.p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { label: 'Data sources', value: counts.sources, suffix: 'M+' },
              { label: 'Professional emails', value: counts.emails, suffix: 'M+' },
              { label: 'Active users', value: counts.users, suffix: 'M+' },
            ].map((stat, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AnimatedCard className="text-center" delay={index * 0.1}>
                  <div className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                    {Math.floor(stat.value)}{stat.suffix}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Everything you need to reach your leads
            </h2>
            <p className="text-xl text-muted-foreground">
              Powerful tools to help you find, verify, and connect with prospects
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Mail,
                title: 'Email Finder',
                description: 'Find email addresses from a person&apos;s name and company domain. Get results in seconds with high confidence scores.',
                link: '/email-finder',
                gradient: 'from-blue-500 to-purple-500',
              },
              {
                icon: CheckCircle,
                title: 'Email Verifier',
                description: 'Verify the validity of any professional email address. Reduce bounce rates and improve email deliverability.',
                link: '/email-finder',
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                icon: Database,
                title: 'Domain Search',
                description: 'Find all email addresses associated with a company domain. Get a complete list of contacts from any organization.',
                link: '/email-finder',
                gradient: 'from-cyan-500 to-blue-500',
              },
              {
                icon: Zap,
                title: 'Campaigns',
                description: 'Create and manage cold email campaigns. Track opens, clicks, and replies to optimize your outreach efforts.',
                link: '/campaigns',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                icon: Search,
                title: 'API Access',
                description: 'Integrate Hunter&apos;s data into your own tools and workflows with our comprehensive REST API.',
                link: '/api-docs',
                gradient: 'from-orange-500 to-red-500',
              },
              {
                icon: Shield,
                title: 'GDPR Compliant',
                description: 'All data sourced from publicly available sources. Fully compliant with GDPR and CCPA regulations.',
                link: '/about',
                gradient: 'from-indigo-500 to-purple-500',
              },
            ].map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AnimatedCard delay={index * 0.1}>
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${feature.gradient} p-3 mb-4 shadow-lg`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <Link href={feature.link} className="text-primary font-medium hover:underline inline-flex items-center gap-2 group">
                    Learn more
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      →
                    </motion.span>
                  </Link>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-90" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Start finding email addresses today
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join millions of professionals using Hunter to connect with the right people
            </p>
            <Link href="/signup">
              <AnimatedButton variant="secondary" size="lg">
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Get started for free
                </span>
              </AnimatedButton>
            </Link>
            <p className="text-sm text-white/80 mt-4">
              50 free searches per month. No credit card required.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
