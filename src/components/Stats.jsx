
import { Users, GraduationCap, Calendar, School } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

const Stats = () => {
  const [data, setData] = useState({
    guru: 0,
    kelas: 0,
    murid: 0,
    tahun: 2026,
  });

  const [loading, setLoading] = useState(true);
  const [counters, setCounters] = useState([0, 0, 0, 0]);

  useEffect(() => {
    let active = true;

    const fetchStats = async () => {
      const { data: result, error } = await supabase
        .from('site_content')
        .select('content')
        .eq('slug', 'statistik')
        .eq('published', true)
        .maybeSingle();

      if (error) {
        console.error('Ralat mendapatkan statistik:', error.message);
      } else if (active && result?.content) {
        setData(result.content);
      }

      if (active) setLoading(false);
    };

    fetchStats();

    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      id: 1,
      label: 'Bilangan Murid',
      value: Number(data.murid) || 0,
      icon: Users,
    },
    {
      id: 2,
      label: 'Bilangan Guru',
      value: Number(data.guru) || 0,
      icon: GraduationCap,
    },
    {
      id: 3,
      label: 'Bilangan Kelas',
      value: Number(data.kelas) || 0,
      icon: School,
    },
    {
      id: 4,
      label: 'Tahun Data',
      value: Number(data.tahun) || 2026,
      icon: Calendar,
    },
  ];

  useEffect(() => {
    if (loading) return;

    const duration = 1500;
    const startTime = performance.now();
    let animationFrame;

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      setCounters(
        stats.map((stat) =>
          Math.floor(stat.value * progress)
        )
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [loading, data]);

  return (
    <section
      id="stats"
      className="py-20 bg-gradient-to-br from-purple-900 to-purple-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Statistik Sekolah
          </h2>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto">
            Maklumat penting tentang SK Taman Muhibbah
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.id}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-purple-900" size={28} />
                </div>

                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  {loading ? '...' : counters[index].toLocaleString('ms-MY')}
                </div>

                <p className="text-purple-200 font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;