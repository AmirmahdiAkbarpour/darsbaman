import { motion } from 'motion/react';
import { Play, BookOpen, Video, Users } from 'lucide-react';

const videos = [
  {
    title: 'معرفی پلتفرم درس با من',
    duration: '۵:۳۰',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    category: 'معرفی',
  },
  {
    title: 'نحوه استفاده از دوره‌های آموزشی',
    duration: '۸:۱۵',
    thumbnail: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
    category: 'آموزش',
  },
  {
    title: 'موفقیت دانش‌آموزان ما',
    duration: '۶:۴۵',
    thumbnail: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
    category: 'نتایج',
  },
];

export default function VideoPreviewSection() {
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
          <h2 className="mb-4">ویدیوهای آموزشی</h2>
          <p className="text-lg text-muted-foreground">
            با تماشای ویدیوها بیشتر با ما آشنا شوید
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                {/* Thumbnail */}
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${video.thumbnail})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Play Button */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-16 h-16 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl">
                      <Play className="w-8 h-8 text-primary-foreground mr-1" fill="currentColor" />
                    </div>
                  </motion.div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm">
                    {video.duration}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-lg text-sm">
                    {video.category}
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white dark:bg-card p-6 border border-border">
                  <h3 className="mb-3 group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Video className="w-4 h-4" />
                      <span>فول HD</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>۱۲۰۰+ بازدید</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            <span>مشاهده همه ویدیوها</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
