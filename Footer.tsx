import { motion } from 'motion/react';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-secondary border-t border-border mt-20">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h3 className="mb-4">عضویت در خبرنامه</h3>
            <p className="text-muted-foreground mb-6">
              جدیدترین دوره‌ها، مطالب آموزشی و تخفیف‌های ویژه را از دست ندهید
            </p>

            {subscribed ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-primary text-center py-4"
              >
                ✓ با موفقیت ثبت شد!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ایمیل خود را وارد کنید"
                  required
                  className="flex-1 px-4 py-3 rounded-lg bg-white dark:bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  عضویت
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* تماس با ما */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="mb-4">تماس با ما</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p className="text-muted-foreground">
                  تهران، میدان انقلاب، خیابان آزادی، پلاک ۱۲۳
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:02188776655" className="text-muted-foreground hover:text-primary transition-colors">
                  ۰۲۱-۸۸۷۷۶۶۵۵
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@darsbaman.ir" className="text-muted-foreground hover:text-primary transition-colors">
                  info@darsbaman.ir
                </a>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://t.me/darsbaman"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-card rounded-lg hover:bg-primary hover:text-primary-foreground transition-all shadow-md"
              >
                <Send className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://eitaa.com/darsbaman"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-card rounded-lg hover:bg-primary hover:text-primary-foreground transition-all shadow-md"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* نقشه */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-64 md:h-full"
          >
            <h3 className="mb-4">موقعیت ما</h3>
            <div className="w-full h-full min-h-[200px] rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.6647779305794!2d51.33841131525881!3d35.69976938019274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e00491ff3dcd9%3A0xf0a77c964ce01f7!2sAzadi%20Tower!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقعیت درس با من"
              ></iframe>
            </div>
          </motion.div>

          {/* درباره ما */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="mb-4">درباره ما</h3>
            <p className="text-muted-foreground leading-relaxed">
              ما در درس با من با یک هدف روشن قدم برداشته‌ایم: ساختن مسیری آسان، حرفه‌ای و قابل اعتماد برای یادگیری.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              اینجا فقط یک وب‌سایت آموزشی نیست؛ یک همراه واقعی در مسیر رشد تحصیلی و شخصی شماست.
            </p>
            <div className="pt-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-block px-4 py-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg"
              >
                یادگیری بدون مرز
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border text-center text-muted-foreground">
          <p>© ۱۴۰۴ درس با من. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}