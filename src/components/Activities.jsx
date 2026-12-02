import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { activities } from '../data/sampleData';

const Activities = () => {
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
      Sukan: 'bg-red-500',
      Akademik: 'bg-blue-500',
      Kemasyarakatan: 'bg-green-500',
      Bahasa: 'bg-purple-500',
      STEM: 'bg-indigo-500',
      Perayaan: 'bg-amber-500',
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <section id="activities" className="py-20 bg-gray-50">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Aktiviti Sekolah</h2>
          <p className="section-subtitle">
            Program dan aktiviti yang dijalankan sepanjang tahun
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="card group cursor-pointer overflow-hidden"
            >
              {/* Image with Overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getCategoryColor(
                      activity.category
                    )}`}
                  >
                    {activity.category}
                  </span>
                </div>

                {/* Date Badge */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-2 shadow-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={16} className="text-purple-900" />
                    <span className="font-semibold text-purple-900">
                      {formatDate(activity.date)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-purple-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {activity.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {activity.description}
                </p>

                <button className="inline-flex items-center gap-2 text-purple-900 font-semibold text-sm group-hover:text-amber-600 transition-colors">
                  <span>Maklumat Lanjut</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-primary">Lihat Semua Aktiviti</button>
        </div>
      </div>
    </section>
  );
};

export default Activities;
