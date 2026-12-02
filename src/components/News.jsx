import { Calendar, Tag, ArrowRight } from 'lucide-react';
import { news } from '../data/sampleData';

const News = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Pengumuman: 'bg-blue-100 text-blue-800',
      Pendaftaran: 'bg-green-100 text-green-800',
      Pencapaian: 'bg-purple-100 text-purple-800',
      Acara: 'bg-amber-100 text-amber-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <section id="news" className="py-20 bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Berita & Pengumuman</h2>
          <p className="section-subtitle">
            Berita terkini dan pengumuman penting dari sekolah
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {news.map((item) => (
            <div key={item.id} className="card group cursor-pointer">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                      item.category
                    )}`}
                  >
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar size={16} />
                  <span>{formatDate(item.date)}</span>
                </div>

                <h3 className="text-xl font-bold text-purple-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">{item.excerpt}</p>

                <button className="inline-flex items-center gap-2 text-purple-900 font-semibold group-hover:text-amber-600 transition-colors">
                  <span>Baca Selanjutnya</span>
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-primary">Lihat Semua Berita</button>
        </div>
      </div>
    </section>
  );
};

export default News;
