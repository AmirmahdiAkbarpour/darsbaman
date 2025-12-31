import { motion } from 'motion/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { AlertCircle, Users, ShoppingCart, Phone, MessageCircle } from 'lucide-react';

interface EmptyPageProps {
  title: string;
}

function EmptyPage({ title }: EmptyPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, 5, -5, 5, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex p-8 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mb-8"
            >
              <AlertCircle className="w-20 h-20 text-primary" />
            </motion.div>
            <h1 className="mb-6">{title}</h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white dark:bg-card p-12 rounded-3xl shadow-xl border border-border"
            >
              <p className="text-2xl text-muted-foreground mb-8">
                محتوایی وجود ندارد
              </p>
              <p className="text-lg text-muted-foreground">
                این بخش در حال توسعه است و به زودی محتوای کامل آن اضافه خواهد شد.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function PrivateTeachingPage() {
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
            <div className="text-center mb-12">
              <div className="inline-flex p-8 bg-gradient-to-br from-green-500 to-teal-500 rounded-full mb-6">
                <Users className="w-20 h-20 text-white" />
              </div>
              <h1 className="mb-6">تدریس خصوصی</h1>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white dark:bg-card p-8 rounded-2xl shadow-lg border border-border"
              >
                <h2 className="mb-4">معلم خصوصی در درس با من</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  اگر به دنبال یادگیری عمیق‌تر هستید، معلمان حرفه‌ای ما کنار شما هستند.
                  تخصصی، منظم، دلسوز و نتیجه‌محور.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  از رفع اشکال تا آموزش کنکوری، از پایه تا پیشرفته—فقط کافی‌ست معلم مناسب خود را انتخاب کنید و مسیر پیشرفتتان را شخصی‌سازی کنید.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-2xl border border-primary/20 text-center"
              >
                <h3 className="mb-4 text-2xl">یک معلم خوب، تفاوت را رقم می‌زند.</h3>
                <div className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl shadow-lg mt-4">
                  به زودی لیست معلمان و امکان رزرو کلاس اضافه می‌شود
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

export function ConsultingPage() {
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
            <div className="text-center mb-12">
              <div className="inline-flex p-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-6">
                <MessageCircle className="w-20 h-20 text-white" />
              </div>
              <h1 className="mb-6">مشاوره تحصیلی</h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-card p-12 rounded-3xl shadow-xl border border-border text-center"
            >
              <p className="text-2xl text-muted-foreground mb-8">
                سیستم مشاوره تحصیلی به زودی راه‌اندازی می‌شود
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                برنامه‌ریزی درسی هوشمند، مشاوره انتخاب رشته، و راهنمایی‌های تخصصی برای موفقیت در کنکور و مدرسه
              </p>
              <div className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl shadow-lg">
                در حال توسعه...
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function ShopPage() {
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
            <div className="text-center mb-12">
              <div className="inline-flex p-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mb-6">
                <ShoppingCart className="w-20 h-20 text-white" />
              </div>
              <h1 className="mb-6">فروشگاه درس با من</h1>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white dark:bg-card p-8 rounded-2xl shadow-lg border border-border"
              >
                <h2 className="mb-4">خریدی که به زندگی‌ت می‌چسبه</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  اینجا فقط یک فروشگاه نیست؛ یک مرکز انتخاب هوشمندانه است.
                  در فروشگاه ما، هر محصولی که بتواند زندگی روزمره، یادگیری یا سبک زندگی شما را بهتر، راحت‌تر و لذت‌بخش‌تر کند، جایی دارد.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  از محصولات آموزشی گرفته تا ابزارهای کاربری، لوازم دیجیتال، بازی‌های فکری، وسایل انگیزشی، لوازم شخصی، کتاب، هدیه و هر محصول کاربردی دیگر — ما تلاش می‌کنیم بهترین‌ها را گرد هم بیاوریم تا شما انتخابی ساده، سریع و مطمئن داشته باشید.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-2xl border border-primary/20 text-center"
              >
                <h3 className="mb-4 text-2xl">در فروشگاه درس با من، فقط خرید نمی‌کنید؛ سطح زندگی‌تان را ارتقا می‌دهید.</h3>
                <div className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl shadow-lg mt-4">
                  فروشگاه به زودی افتتاح می‌شود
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

export function ContactPage() {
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
            <div className="text-center mb-12">
              <div className="inline-flex p-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-6">
                <Phone className="w-20 h-20 text-white" />
              </div>
              <h1 className="mb-6">تماس با ما</h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-card p-12 rounded-3xl shadow-xl border border-border text-center"
            >
              <p className="text-2xl text-muted-foreground mb-8">
                اطلاعات تماس کامل در فوتر سایت موجود است
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                می‌توانید از طریق فرم نظرسنجی در صفحه اصلی یا اطلاعات تماس در پایین سایت با ما در ارتباط باشید.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}