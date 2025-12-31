import { motion } from 'motion/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calculator, Atom, BookOpen, Languages, Globe, Crown } from 'lucide-react';

interface SubjectPageProps {
  title: string;
  icon: typeof Calculator;
  description: string;
  color: string;
}

function SubjectPage({ title, icon: Icon, description, color }: SubjectPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div 
              className="inline-flex p-8 rounded-full mb-8 shadow-2xl"
              style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
            >
              <Icon className="w-20 h-20 text-white" />
            </div>
            <h1 className="mb-8">{title}</h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-card p-12 rounded-3xl shadow-xl border border-border"
            >
              <p className="text-2xl text-muted-foreground mb-8">{description}</p>
              <div className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl">
                به زودی محتوای کامل اضافه می‌شود
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function MathPage() {
  return (
    <SubjectPage
      title="ریاضی"
      icon={Calculator}
      description="آموزش جامع ریاضی از پایه تا پیشرفته با بهترین معلمان"
      color="#ff6b35"
    />
  );
}

export function SciencePage() {
  return (
    <SubjectPage
      title="علوم"
      icon={Atom}
      description="درک عمیق مفاهیم علوم با روش‌های آموزشی نوین"
      color="#00ccff"
    />
  );
}

export function ArabicPage() {
  return (
    <SubjectPage
      title="عربی"
      icon={BookOpen}
      description="یادگیری زبان عربی از صفر تا صد"
      color="#00ff88"
    />
  );
}

export function LiteraturePage() {
  return (
    <SubjectPage
      title="ادبیات"
      icon={BookOpen}
      description="شعر و ادب فارسی با تدریس جذاب و کاربردی"
      color="#9d4edd"
    />
  );
}

export function LanguagePage() {
  return (
    <SubjectPage
      title="زبان انگلیسی"
      icon={Globe}
      description="تسلط کامل بر زبان انگلیسی با معلمان مجرب"
      color="#f72585"
    />
  );
}

export function ChessPage() {
  return (
    <SubjectPage
      title="شطرنج"
      icon={Crown}
      description="آموزش حرفه‌ای شطرنج از مبتدی تا پیشرفته"
      color="#ffd60a"
    />
  );
}
