import { Calendar, Clock, MapPin } from 'lucide-react';
import { calendarEvents } from '../data/sampleData';

const SchoolCalendar = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getEventTypeStyle = (type) => {
    const styles = {
      akademik: 'bg-blue-100 text-blue-800 border-blue-300',
      pentadbiran: 'bg-purple-100 text-purple-800 border-purple-300',
      peperiksaan: 'bg-red-100 text-red-800 border-red-300',
      cuti: 'bg-green-100 text-green-800 border-green-300',
      kokurikulum: 'bg-amber-100 text-amber-800 border-amber-300',
      acara: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    };
    return styles[type] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getEventTypeIcon = (type) => {
    const colors = {
      akademik: 'text-blue-600',
      pentadbiran: 'text-purple-600',
      peperiksaan: 'text-red-600',
      cuti: 'text-green-600',
      kokurikulum: 'text-amber-600',
      acara: 'text-indigo-600',
    };
    return colors[type] || 'text-gray-600';
  };

  return (
    <section id="calendar" className="py-20 bg-gray-50">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Takwim Sekolah</h2>
          <p className="section-subtitle">
            Jadual acara dan aktiviti penting sepanjang tahun
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Calendar Grid */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <div className="space-y-4">
              {calendarEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex flex-col md:flex-row gap-4 p-5 rounded-xl border-2 border-gray-100 hover:border-purple-200 hover:shadow-md transition-all duration-300 group"
                >
                  {/* Date Badge */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-900 to-purple-700 rounded-xl flex flex-col items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                      <span className="text-2xl font-bold">
                        {new Date(event.date).getDate()}
                      </span>
                      <span className="text-xs uppercase tracking-wide">
                        {new Date(event.date).toLocaleDateString('ms-MY', {
                          month: 'short',
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="flex-grow">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-bold text-lg text-purple-900 group-hover:text-amber-600 transition-colors">
                        {event.title}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getEventTypeStyle(
                          event.type
                        )}`}
                      >
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-3">
                      {event.description}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar
                        size={16}
                        className={getEventTypeIcon(event.type)}
                      />
                      <span>{formatDate(event.date)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
            <h3 className="font-bold text-purple-900 mb-4">Legenda:</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                'akademik',
                'pentadbiran',
                'peperiksaan',
                'cuti',
                'kokurikulum',
                'acara',
              ].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded-full border-2 ${getEventTypeStyle(
                      type
                    )}`}
                  ></span>
                  <span className="text-sm text-gray-700 capitalize">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Download Button */}
          <div className="text-center mt-8">
            <button className="btn-primary">Muat Turun Takwim Penuh</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchoolCalendar;
