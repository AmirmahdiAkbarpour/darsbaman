import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, BookOpen, Users, ShoppingBag, MessageCircle } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'آموزش رایگان',
    description: 'دسترسی به صدها ویدیوی آموزشی رایگان در تمام رشته‌ها',
    color: 'from-blue-500 to-purple-500',
  },
  {
    icon: Users,
    title: 'تدریس خصوصی',
    description: 'معلمان حرفه‌ای برای کلاس‌های اختصاصی و شخصی‌سازی شده',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: ShoppingBag,
    title: 'فروشگاه هوشمند',
    description: 'خرید بهترین محصولات آموزشی و کاربردی در زندگی روزمره',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: MessageCircle,
    title: 'مشاوره تحصیلی',
    description: 'برنامه‌ریزی درسی و مشاوره تخصصی برای موفقیت شما',
    color: 'from-pink-500 to-rose-500',
  },
];

export default function FeaturesCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % features.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + features.length) % features.length);
  };

  const Icon = features[current].icon;

  return (
    <section className="py-16 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">خدمات ویژه ما</h2>
          <p className="text-lg text-muted-foreground">
            همه چیز برای یادگیری و پیشرفت شما
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-80 lg:h-96 flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute w-full"
              >
                <div className={`bg-gradient-to-br ${features[current].color} p-12 rounded-3xl shadow-2xl`}>
                  <div className="text-center text-white">
                    <div className="inline-flex p-6 bg-white/20 backdrop-blur-md rounded-2xl mb-6">
                      <Icon className="w-16 h-16" />
                    </div>
                    <h3 className="text-3xl lg:text-4xl mb-4 text-white">{features[current].title}</h3>
                    <p className="text-xl text-white/90">{features[current].description}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(-1)}
              className="p-3 bg-white dark:bg-card rounded-full shadow-lg hover:shadow-xl transition-shadow border border-border"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            <div className="flex items-center gap-2">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === current ? 'w-8 bg-primary' : 'w-3 bg-muted'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(1)}
              className="p-3 bg-white dark:bg-card rounded-full shadow-lg hover:shadow-xl transition-shadow border border-border"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
