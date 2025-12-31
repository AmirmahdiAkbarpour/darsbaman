import { motion } from 'motion/react';
import { Star, Award, BookOpen } from 'lucide-react';

const teachers = [
  {
    name: 'دکتر محمد رضایی',
    subject: 'ریاضی و فیزیک',
    experience: '۱۵ سال',
    students: '۲۵۰۰+',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400',
  },
  {
    name: 'مهندس سارا احمدی',
    subject: 'شیمی و زیست‌شناسی',
    experience: '۱۰ سال',
    students: '۱۸۰۰+',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  },
  {
    name: 'استاد علی محمدی',
    subject: 'ادبیات و عربی',
    experience: '۲۰ سال',
    students: '۳۰۰۰+',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    name: 'خانم مریم کریمی',
    subject: 'زبان انگلیسی',
    experience: '۸ سال',
    students: '۱۵۰۰+',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
  },
];

export default function TopTeachersSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">معلمان برتر ما</h2>
          <p className="text-lg text-muted-foreground">
            آموزش با بهترین اساتید کشور
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white dark:bg-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${teacher.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                
                {/* Rating Badge */}
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{teacher.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="mb-2">{teacher.name}</h3>
                <p className="text-primary mb-4">{teacher.subject}</p>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    <span>تجربه: {teacher.experience}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span>دانش‌آموزان: {teacher.students}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  مشاهده پروفایل
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
