import { motion } from 'motion/react';
import { Sparkles, Target, Award } from 'lucide-react';

export default function SloganSection() {
  const features = [
    {
      icon: Sparkles,
      title: 'یادگیری آسان',
      description: 'با روش‌های نوین و ساده',
    },
    {
      icon: Target,
      title: 'نتیجه قطعی',
      description: 'با برنامه‌ریزی هوشمندانه',
    },
    {
      icon: Award,
      title: 'پیشرفت واقعی',
      description: 'با معلمان حرفه‌ای',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-5xl mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            درس با من؛ یادگیری بدون مرز
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              درس با من جایی‌ست که یادگیری، ساده، جذاب و در دسترس همه می‌شود. ما باور داریم که هر دانش‌آموز، با ابزار درست و مسیر آموزشی صحیح، می‌تواند به بهترین نسخه از خودش تبدیل شود.
            </p>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              در این وب‌سایت، از آموزش‌های رایگان گرفته تا کلاس‌های خصوصی با معلمان حرفه‌ای، همه‌چیز فراهم است تا هیچ سوالی بی‌پاسخ نماند و هیچ استعدادی خاموش نشود.
            </p>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              اگر به دنبال منابع کامل، نکات تستی، ویدیوهای آموزشی و برنامه‌ریزی درسی هستی، همین‌جا مقصد توست.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-card p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border"
              >
                <div className="mb-4 inline-flex p-4 bg-gradient-to-br from-primary to-accent rounded-xl">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* شعارها */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center space-y-4"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full shadow-lg">
              یاد بگیر، رشد کن، برنده باش
            </div>
            <div className="px-6 py-3 bg-white dark:bg-card border-2 border-primary rounded-full shadow-lg">
              از سؤال تا موفقیت، همراهت هستیم
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}