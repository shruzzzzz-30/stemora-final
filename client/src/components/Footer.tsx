import { Instagram, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { label: 'Courses', href: '/#3' },
    { label: 'Internships', href: '/#internships' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const programs = [
    { label: 'Robotics Base Course', href: '/#courses' },
    { label: 'Robo Circuits Course', href: '/#courses' },
    { label: 'Summer Camps', href: '/#courses' },
    { label: 'Internships', href: '/#internships' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white overflow-hidden">
      {/* subtle top hairline glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          {/* Logo & About */}
          <div className="md:col-span-1">
            <a href="/" className="inline-block mb-5">
              <img
                src="/logop.jpg"
                alt="STEMORA Logo"
                className="h-14 w-auto object-contain rounded-md"
              />
            </a>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Lighting young minds through innovative robotics and STEM
              education programs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm tracking-wide uppercase text-gray-300 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-gray-400 hover:text-[#5CE1E6] transition-colors duration-200"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold text-sm tracking-wide uppercase text-gray-300 mb-5">
              Our Programs
            </h3>
            <ul className="space-y-3 text-sm">
              {programs.map((program) => (
                <li key={program.label}>
                  <a
                    href={program.href}
                    className="group inline-flex items-center gap-1.5 text-gray-400 hover:text-[#FFDE59] transition-colors duration-200"
                  >
                    {program.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-sm tracking-wide uppercase text-gray-300 mb-5">
              Contact Us
            </h3>
            <div className="space-y-4 text-sm">
              <a
                href="mailto:stemoraeducation@gmail.com"
                className="flex items-start gap-3 text-gray-400 hover:text-[#FFDE59] transition-colors group"
              >
                <span className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <Mail className="w-4 h-4 text-[#5CE1E6]" />
                </span>
                <span className="pt-1.5 break-all">stemoraeducation@gmail.com</span>
              </a>

              <a
                href="https://wa.me/917090000417?text=Hi%20Stemora%20%0AI%20am%20interested%20in%20your%20STEM%20and%20robotics%20programs.%20Please%20share%20more%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-gray-400 hover:text-[#FFDE59] transition-colors group"
              >
                <span className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <Phone className="w-4 h-4 text-[#5CE1E6]" />
                </span>
                <span className="pt-1.5">+91 7090000417</span>
              </a>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=1300,+1st+Cross+Rd,+Geethanjali+Layout,+HAL+3rd+Stage,+Bengaluru+560075"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-gray-400 hover:text-[#FFDE59] transition-colors group"
              >
                <span className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <MapPin className="w-4 h-4 text-[#5CE1E6]" />
                </span>
                <span className="pt-1.5 leading-relaxed">
                  1300, 1st Cross Rd, Geethanjali Layout, HAL 3rd Stage,
                  Bhoomi Reddy Colony, New Tippasandra, Bengaluru, Karnataka
                  560075, India
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Instagram Icon Only */}
          <div className="flex justify-center mb-6">
            <a
              href="https://www.instagram.com/stemora_india?igsh=MWM2YTh6cDRiczk1dA==+"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-3 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-xs tracking-wide text-gray-500">
            © {new Date().getFullYear()} STEMORA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
