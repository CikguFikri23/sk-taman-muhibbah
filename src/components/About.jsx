import { Target, Eye, CheckCircle2, Users } from 'lucide-react';
import { visionMission, administration } from '../data/sampleData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="section-container">
        {/* Visi & Misi */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="section-title">Visi & Misi</h2>
            <p className="section-subtitle">
              Haluan dan matlamat pendidikan SK Taman Muhibbah
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Visi */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Eye className="text-purple-900" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-purple-900">Visi</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                {visionMission.vision}
              </p>
            </div>

            {/* Misi */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Target className="text-amber-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-purple-900">Misi</h3>
              </div>
              <ul className="space-y-3">
                {visionMission.mission.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2
                      className="text-amber-500 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Objektif */}
          <div className="mt-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-md p-8">
              <h3 className="text-2xl font-bold text-purple-900 mb-6 text-center">
                Objektif Strategik
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {visionMission.objectives.map((objective, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-purple-50 rounded-xl"
                  >
                    <div className="w-8 h-8 bg-purple-900 text-white rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700">{objective}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pentadbiran */}
        <div>
          <div className="text-center mb-12">
            <h2 className="section-title">Pentadbiran Sekolah</h2>
            <p className="section-subtitle">
              Kepimpinan dan pengurusan SK Taman Muhibbah
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {administration.map((admin) => (
              <div key={admin.id} className="card text-center group">
                <div className="p-6">
                  <div className="relative mb-4 mx-auto w-32 h-32">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-amber-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <img
                      src={admin.image}
                      alt={admin.name}
                      className="relative w-full h-full object-cover rounded-2xl border-4 border-white shadow-lg"
                    />
                  </div>
                  <h3 className="font-bold text-lg text-purple-900 mb-1">
                    {admin.name}
                  </h3>
                  <p className="text-sm text-amber-600 font-medium">
                    {admin.position}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
