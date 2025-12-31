import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'آیا آموزش‌های رایگان هم دارید؟',
    answer: 'بله! ما طیف گسترده‌ای از ویدیوهای آموزشی رایگان در تمام رشته‌ها ارائه می‌دهیم که می‌توانید بدون هیچ هزینه‌ای از آن‌ها استفاده کنید.',
  },
  {
    question: 'چطور می‌توانم معلم خصوصی رزرو کنم؟',
    answer: 'در بخش تدریس خصوصی می‌توانید معلمان را براساس تخصص، تجربه و نظرات دانش‌آموزان مقایسه کرده و کلاس خود را رزرو کنید. به زودی این امکان فعال می‌شود.',
  },
  {
    question: 'آیا گواهینامه معتبر دریافت می‌کنم؟',
    answer: 'پس از اتمام هر دوره آموزشی و قبولی در آزمون نهایی، گواهینامه معتبر برای شما صادر می‌شود.',
  },
  {
    question: 'آیا امکان بازپرداخت وجود دارد؟',
    answer: 'بله، اگر از کیفیت آموزش راضی نباشید، طبق قوانین و مقررات سایت می‌توانید درخواست بازپرداخت دهید.',
  },
  {
    question: 'چگونه می‌توانم پیشرفت خود را پیگیری کنم؟',
    answer: 'در پنل کاربری خود می‌توانید وضعیت پیشرفت، نمرات آزمون‌ها، و گزارش عملکردتان را مشاهده کنید.',
  },
  {
    question: 'آیا برای موبایل هم اپلیکیشن دارید؟',
    answer: 'در حال حاضر وب‌سایت ما کاملاً موبایل‌فرندلی است و به زودی اپلیکیشن موبایل نیز راه‌اندازی خواهد شد.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
          <h2 className="mb-4">سوالات متداول</h2>
          <p className="text-lg text-muted-foreground">
            پاسخ سوالات پرتکرار شما در اینجاست
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white dark:bg-card rounded-xl shadow-lg border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-right hover:bg-secondary/50 transition-colors"
              >
                <span className="text-lg pr-2">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 mr-4"
                >
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-primary" />
                  )}
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
