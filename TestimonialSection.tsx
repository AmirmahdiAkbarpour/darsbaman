import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'سارا احمدی',
    role: 'دانش‌آموز دوازدهم',
    text: 'با کمک معلمان درس با من توانستم در کنکور رتبه برتر کسب کنم. آموزش‌های حرفه‌ای و دلسوزانه‌شان واقعاً تفاوت ایجاد کرد.',
    rating: 5,
  },
  {
    name: 'علی محمدی',
    role: 'دانش‌آموز نهم',
    text: 'قبلاً از ریاضی می‌ترسیدم، اما با روش‌های آموزشی جذاب اینجا، الان ریاضی درس مورد علاقه‌ام شده!',
    rating: 5,
  },
  {
    name: 'مریم رضایی',
    role: 'دانش‌آموز یازدهم',
    text: 'فروشگاه درس با من عالیه! همه چیزی که برای مطالعه نیاز دارم رو از اینجا تهیه می‌کنم. محصولات باکیفیت و تحویل سریع.',
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">نظر دانش‌آموزان</h2>
          <p className="text-lg text-muted-foreground">
            آنچه دانش‌آموزان ما درباره تجربه‌شان می‌گویند
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-card p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border relative"
            >
              <div className="absolute top-6 left-6 opacity-10">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              <div className="relative z-10">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div>
                  <div className="mb-1">{testimonial.name}</div>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
