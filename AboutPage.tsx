import { motion } from 'motion/react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-center mb-12">درباره درس با من</h1>

            <div className="space-y-6 text-lg leading-relaxed">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white dark:bg-card p-8 rounded-2xl shadow-lg border border-border"
              >
                <p className="mb-4">
                  ما در درس با من با یک هدف روشن قدم برداشته‌ایم:
                  ساختن مسیری آسان، حرفه‌ای و قابل اعتماد برای یادگیری.
                </p>
                <p>
                  اینجا فقط یک وب‌سایت آموزشی نیست؛ یک همراه واقعی در مسیر رشد تحصیلی و شخصی شماست. باور داریم که موفقیت، مخصوص افراد خاص نیست؛ مخصوص کسانی‌ست که درست یاد می‌گیرند و درست ادامه می‌دهند.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-2xl border border-primary/20"
              >
                <p className="mb-4">
                  در درس با من، بهترین معلمان، دقیق‌ترین منابع آموزشی، و بروزترین روش‌های یادگیری در اختیار شماست تا بدون سردرگمی، از نقطه شروع تا رسیدن به نتیجه همراه‌تان باشیم.
                </p>
                <p>
                  چه بخواهید آموزش رایگان ببینید، چه معلم خصوصی بگیرید، یا ابزار و محصولات مناسب مطالعه را از فروشگاه آموزشی ما تهیه کنید؛ اینجا همه‌چیز برای یک اتفاق مهم آماده است:
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-center py-12"
              >
                <div className="inline-block px-12 py-6 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl shadow-2xl text-3xl">
                  پیشرفت شما
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
