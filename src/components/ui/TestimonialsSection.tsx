import React, { useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Quote } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

// Variants for the section title and description
const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Variants for testimonial cards
const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.2 },
  }),
};

// Variants for company logos
const logoVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const TestimonialsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '0px 0px -100px 0px' });

  const testimonials = [
    {
      quote: "MalwareDefendAI has transformed our endpoint security posture. The deep learning detection has caught sophisticated threats that our previous solution missed completely.",
      author: "Sarah Chen",
      title: "CISO, Global Finance Corp",
    },
    {
      quote: "What impressed me the most was the minimal performance impact. Our systems run just as fast with MalwareDefendAI as they did without it, while providing superior protection.",
      author: "Michael Rodriguez",
      title: "IT Director, HealthTech Solutions",
    },
    {
      quote: "The zero-day detection capabilities are outstanding. When the recent ransomware outbreak hit, our systems were protected before the threat was even widely known.",
      author: "David Okafor",
      title: "Security Engineer, TechVision Inc",
    },
  ];

  const companies = ['TechCorp', 'GlobalSec', 'InnovateSystems', 'SecureNet', 'ShieldForce'];

  return (
    <section className="py-16 md:py-24 px-6 bg-slate-50 dark:bg-slate-900 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16 "
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by <span className="text-gradient">Security Professionals</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            See why organizations around the world trust our technology to protect their critical systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={index}
            >
              <Card className="p-6 glass-card    flex flex-col h-full cyber-border hover:cyber-glow transition-all duration-300">
                <div className="mb-4">
                  <Quote className="h-8 w-8 text-primary/30" />
                </div>
                <p className="text-slate-600 dark:text-slate-300 flex-grow mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <Separator className="mb-4" />
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.title}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {companies.map((company, index) => (
              <motion.div
                key={company}
                className="text-2xl font-bold text-slate-400 dark:text-slate-600"
                variants={logoVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                custom={index}
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;