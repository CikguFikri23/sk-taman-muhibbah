import { Mail, Phone, MapPin, Facebook, Heart } from 'lucide-react';
import { schoolInfo } from '../data/sampleData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const quickLinks = [
    { label: 'Profil Sekolah', id: 'about' },
    { label: 'Berita', id: 'news' },
    { label: 'Aktiviti', id: 'activities' },
    { label: 'Galeri', id: 'gallery' },
    { label: 'Takwim', id: 'calendar' },
    { label: 'Hubungi Kami', id: 'contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-purple-900 to-purple-800 text-white">
      <div className="section-container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* School Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center font-bold text-xl text-purple-900">
                SK
              </div>
              <div>
                <h3 className="font-bold text-lg">{schoolInfo.name}</h3>
                <p className="text-purple-200 text-sm">{schoolInfo.code}</p>
              </div>
            </div>
            <p className="text-amber-400 font-semibold mb-4">
              {schoolInfo.slogan}
            </p>
            <p className="text-purple-200 text-sm leading-relaxed">
              Menyediakan pendidikan berkualiti untuk melahirkan generasi cemerlang dan
              berakhlak mulia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Pautan Pantas</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-purple-200 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-400 flex-shrink-0 mt-1" />
                <span className="text-purple-200 text-sm">{schoolInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-400 flex-shrink-0" />
                <span className="text-purple-200 text-sm">{schoolInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-400 flex-shrink-0" />
                <span className="text-purple-200 text-sm">{schoolInfo.email}</span>
              </li>
            </ul>
          </div>

          {/* Social Media & Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Ikuti Kami</h3>
            <a
              href={schoolInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors mb-6"
            >
              <Facebook size={20} />
              <span className="text-sm">Facebook</span>
            </a>

            <div className="mt-6">
              <h4 className="font-semibold mb-3 text-sm">Pautan Penting</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.moe.gov.my"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-200 hover:text-amber-400 transition-colors text-sm"
                  >
                    Kementerian Pendidikan Malaysia
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.jpnjohor.gov.my"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-200 hover:text-amber-400 transition-colors text-sm"
                  >
                    JPN Johor
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-purple-200 hover:text-amber-400 transition-colors text-sm"
                  >
                    PPD Kulai
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-purple-200 text-sm text-center md:text-left">
              © {currentYear} {schoolInfo.name}. Hak Cipta Terpelihara.
            </p>
            <p className="text-purple-200 text-sm flex items-center gap-2">
              Dibina dengan <Heart size={16} className="text-red-400 fill-red-400" /> untuk
              pendidikan berkualiti
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
