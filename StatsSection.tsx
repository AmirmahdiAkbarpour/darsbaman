import { motion } from 'motion/react';
import { Users, BookOpen, Award, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatProps {
  icon: typeof Users;
  end: number;
  label: string;
  suffix?: string;
}

function StatCounter({ icon: Icon, end, label, suffix = '' }: StatProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        setHasAnimated(true);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [end, hasAnimated]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onViewportEnter={() => setHasAnimated(true)}
      className="text-center"
    >
      <div className="inline-flex p-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl mb-4">
        <Icon className="w-12 h-12 text-primary" />
      </div>
      <div className="text-4xl lg:text-5xl mb-2">
        {count.toLocaleString('fa-IR')}
        {suffix}
      </div>
      <p className="text-muted-foreground">{label}</p>
    </motion.div>
  );
}

export default function StatsSection() {
  const stats = [
    { icon: Users, end: 5000, label: 'دانش‌آموز فعال', suffix: '+' },
    { icon: BookOpen, end: 250, label: 'دوره آموزشی', suffix: '+' },
    { icon: Award, end: 50, label: 'معلم برتر', suffix: '+' },
    { icon: Star, end: 98, label: 'رضایت مندی', suffix: '%' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">دستاوردهای ما</h2>
          <p className="text-lg text-muted-foreground">
            اعداد و ارقام، گواه تلاش و پیشرفت ما در کنار شماست
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <StatCounter key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
