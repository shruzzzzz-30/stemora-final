import { useEffect, useState } from "react";
import {
  ArrowRight,
  Zap,
  Code,
  Cpu,
  Rocket,
  Wifi,
  Cog,
  Brain,
  Lightbulb,
  Trophy,
  Bot,
  GraduationCap,
  BookOpen,
  Camera,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactFormModal from "@/components/ContactFormModal";
import Reveal from "@/components/Reveal";

export default function Home() {
  // ================= COUNTERS =================
  const [counters, setCounters] = useState({
    mentors: 0,
    schools: 0,
    internships: 0,
    exhibitions: 0,
  });

  // ================= HERO IMAGE SLIDER =================
  const heroImages = ["/g1.jpg", "/g3.jpg", "/hero6.jpg"];
  const [currentImage, setCurrentImage] = useState(0);

  // ================= MODALS =================
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [expoModalOpen, setExpoModalOpen] = useState(false);

  // ================= COUNTER ANIMATION =================
  useEffect(() => {
    const interval = setInterval(() => {
      setCounters((prev) => ({
        mentors: prev.mentors < 30 ? prev.mentors + 1 : 30,
        schools: prev.schools < 25 ? prev.schools + 1 : 25,
        internships: prev.internships < 50 ? prev.internships + 1 : 50,
        exhibitions: prev.exhibitions < 13 ? prev.exhibitions + 1 : 13,
      }));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // ================= HERO IMAGE AUTO SLIDE =================
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  // ================= OFFERINGS =================
  const offerings = [
    { icon: Zap, title: "Circuit Building", description: "Learn to design and build electronic circuits" },
    { icon: Code, title: "Coding", description: "Master programming fundamentals and advanced concepts" },
    { icon: Cpu, title: "Circuit Design", description: "Professional circuit design and simulation" },
    { icon: Rocket, title: "Robotics", description: "Build and program advanced robotic systems" },
    { icon: Wifi, title: "Internt Of Things (IOT)", description: "Internet of Things development and applications" },
    { icon: Cog, title: "Mechatronics", description: "Combine mechanics, electronics, and control systems" },
    { icon: Brain, title: "Artificial Intelligence", description: "AI and machine learning fundamentals" },
    { icon: Lightbulb, title: "Advanced Electronics", description: "Deep dive into electronic systems" },
    { icon: Trophy, title: "Robotics Festival", description: "Showcase your skills in our annual festival" },
  ];

  // ================= COURSES =================
  const courses = [
    {
      title: "Robotics Base Course",
      description:
        "A beginner-friendly course introducing robotics principles, basic programming, and hands-on building experience.",
    },
    {
      title: "Robo Circuits Course",
      description:
        "Dive deeper into circuit design and electronics integration with real-world robotics applications.",
    },
    {
      title: "Robotics Summer Camps",
      description:
        "Intensive programs offering immersive learning through projects, teamwork, and competitions.",
    },
  ];

  // ================= GALLERY =================
  const galleryImages = [
    { id: 1, src: "/g1.jpg", title: "Workshop Session" },
    { id: 2, src: "/g2.jpg", title: "Classroom Learning" },
    { id: 3, src: "/g3.jpg", title: "Robot Building" },
    { id: 4, src: "/g4.jpg", title: "Team Projects" },
    { id: 5, src: "/g5.jpg", title: "Competition Day" },
    { id: 6, src: "/g6.jpg", title: "Student Success" },
  ];

  return (
    <>
      <Header />

      {/* ================= HERO SECTION ================= */}
      <section className="aurora relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            {/* LEFT: TEXT + BUTTON + COUNTERS */}
            <div className="order-2 lg:order-1">
              <Reveal>
                <span className="eyebrow mb-6">
                  <span className="eyebrow-dot" />
                  STEM &amp; Robotics Education
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-[1.08] tracking-tight">
                  <span className="text-slate-900">Bridging </span>
                  <span
                    className="
                      bg-gradient-to-r
                      from-[#E0C24A]
                      via-[#2FAFC4]
                      to-[#E0C24A]
                      bg-clip-text text-transparent
                      animate-gradient
                      inline-block
                    "
                  >
                    Imagination
                  </span>
                  <br />
                  <span
                    className="
                      bg-gradient-to-r
                      from-[#E0C24A]
                      via-[#2FAFC4]
                      to-[#E0C24A]
                      bg-clip-text text-transparent
                      animate-gradient
                      inline-block
                    "
                  >
                    &amp; Innovation
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="text-lg md:text-xl text-slate-600 mb-9 leading-relaxed max-w-xl">
                  At Stemora, we make robotics and STEM learning engaging and
                  practical, inspiring young minds to become tomorrow's
                  engineers and innovators.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <Button
                  onClick={() => setContactModalOpen(true)}
                  className="btn-premium bg-primary hover:bg-primary/90 text-white font-semibold px-9 h-14 rounded-full text-base mb-10"
                >
                  Get In Touch
                  <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </Reveal>

              {/* COUNTERS */}
              <Reveal delay={0.2}>
                <div className="grid grid-cols-4 gap-3 max-w-lg">
                  <Counter label="Mentors" value={counters.mentors} color="yellow" />
                  <Counter label="Schools" value={counters.schools} color="blue" />
                  <Counter label="Internships" value={counters.internships} color="blue" />
                  <Counter label="Exhibitions" value={counters.exhibitions} color="yellow" />
                </div>
              </Reveal>
            </div>

            {/* RIGHT: IMAGE */}
            <div className="order-1 lg:order-2">
              <Reveal y={32}>
                <div className="relative">
                  <div className="hero-panel media-tile relative rounded-[2rem] overflow-hidden border border-slate-200/70 bg-white">
                    <img
                      src={heroImages[currentImage]}
                      alt="STEM Robotics Learning"
                      className="w-full h-[420px] sm:h-[480px] md:h-[560px] object-cover transition-opacity duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D91]/20 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* floating badge */}
                  <div className="hidden sm:flex items-center gap-3 glass-panel absolute -bottom-6 -left-6 rounded-2xl px-5 py-4 bg-white/90 shadow-[0_20px_40px_-16px_rgba(10,61,145,0.35)]">
                    <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-[#0A3D91]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 leading-none mb-1">
                        Hands-on Learning
                      </div>
                      <div className="text-xs text-slate-500">
                        Real projects, real robots
                      </div>
                    </div>
                  </div>

                  {/* image dots */}
                  <div className="flex items-center gap-2 justify-center mt-8">
                    {heroImages.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`Show slide ${i + 1}`}
                        onClick={() => setCurrentImage(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === currentImage ? "w-8 bg-primary" : "w-1.5 bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CORE OFFERINGS ================= */}
      <section id="cour" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <Reveal className="flex flex-col items-center text-center mb-16">
            <span className="eyebrow mb-5">
              <span className="eyebrow-dot" />
              What We Teach
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight max-w-2xl">
              Our Core Offerings
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(i % 3) * 0.06}>
                  <div className="card-premium border-glow group bg-white border border-slate-200/80 rounded-2xl p-7 h-full">
                    <div className="icon-tile w-12 h-12 flex items-center justify-center rounded-xl bg-[#0A3D91]/8 mb-5">
                      <Icon className="w-6 h-6 text-[#0A3D91]" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= INTERNSHIP ================= */}
      <section id="internships" className="aurora py-24 bg-gradient-to-br from-primary/[0.06] to-secondary/[0.08]">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div>
              <span className="eyebrow mb-5">
                <span className="eyebrow-dot" />
                Real World Experience
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-5 leading-tight flex items-center gap-3">
                <GraduationCap className="w-9 h-9 text-[#0A3D91]" />
                Internship Opportunities
              </h2>

              <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                Gain real-world experience through mentor-led guidance,
                hands-on projects, and exposure to industry-level workflows.
              </p>

              <Button
                onClick={() => setExpoModalOpen(true)}
                className="btn-premium bg-primary hover:bg-primary/90 text-white font-semibold px-8 h-13 py-3 rounded-full"
              >
                Participate in Internship
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </Reveal>

          <Reveal y={32} delay={0.1}>
            <div className="flex justify-center">
              <div className="relative w-56 h-56 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />
                <Rocket className="relative w-32 h-32 text-primary/50" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= COURSES ================= */}
      <section id="3" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <Reveal className="flex flex-col items-center text-center mb-16">
            <span className="eyebrow mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Courses
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-7">
            {courses.map((course, i) => (
              <Reveal key={course.title} delay={i * 0.08}>
                <div className="card-premium border-glow group border border-slate-200/80 rounded-2xl p-8 bg-white h-full flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-[#0A3D91] transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-slate-600 mb-8 leading-relaxed flex-1">
                    {course.description}
                  </p>

                  <Button
                    variant="outline"
                    onClick={() => setContactModalOpen(true)}
                    className="
                      btn-premium
                      rounded-full
                      px-6
                      font-medium
                      border-slate-300
                      w-fit
                      group-hover:bg-primary
                      group-hover:text-white
                      group-hover:border-primary
                      transition-colors duration-300
                    "
                  >
                    Learn More
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <Reveal className="flex flex-col items-center text-center mb-16">
            <span className="eyebrow mb-5">
              <Camera className="w-3.5 h-3.5" />
              Moments
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Snapshots with Our Children
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <Reveal key={img.id} delay={(i % 3) * 0.06}>
                <div className="media-tile group relative h-64 md:h-80 rounded-3xl overflow-hidden bg-white border border-slate-200/70">
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <p className="text-white text-base font-semibold p-5">
                      {img.title}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR PARTNERS ================= */}
      <section className="py-20 overflow-hidden bg-gradient-to-r from-[#E6FAFD] via-[#ECFEFF] to-[#FFF6D5]">
        <Reveal className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Partners
          </h2>
          <p className="text-slate-600 mt-3">
            We are proud to collaborate with these amazing technologies.
          </p>
        </Reveal>

        {/* Marquee Wrapper */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#E6FAFD] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#FFF6D5] to-transparent z-10" />
          <div className="marquee">
            <div className="marquee__track">
              {[
                "/arduino-logo.png",
                "/prr.png",
                "/microbit.png",
                "/Scratch.png",
                "/blix.jpg",
                "/lego.png",
                // duplicate (MANDATORY)
                "/arduino-logo.png",
                "/prr.png",
                "/microbit.png",
                "/Scratch.png",
                "/blix.jpg",
                "/lego.png",
              ].map((logo, i) => (
                <img
                  key={i}
                  src={logo}
                  alt="Partner logo"
                  className="partner-logo h-16 w-auto object-contain mx-12"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="aurora aurora-dark relative overflow-hidden py-24 text-center bg-[#0A3D91]">
        <Reveal className="relative max-w-2xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Enroll Today
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold mb-5 tracking-tight text-white">
            Ready to Start Your STEM Journey?
          </h2>

          <p className="text-white/75 text-lg mb-10 leading-relaxed">
            Inspire curiosity, creativity, and confidence through hands-on
            robotics and STEM learning.
          </p>

          <Button
            onClick={() => setContactModalOpen(true)}
            className="btn-premium bg-primary hover:bg-primary/90 text-[#0A3D91] px-10 h-14 rounded-full font-bold text-base"
          >
            Book Free Class
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Reveal>
      </section>

      {/* ================= MODALS ================= */}
      <ContactFormModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        formType="book_free_class"
      />

      <ContactFormModal
        isOpen={expoModalOpen}
        onClose={() => setExpoModalOpen(false)}
        formType="book_expo_slot"
      />

      <Footer />
    </>
  );
}

// ================= COUNTER COMPONENT =================
function Counter({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: "yellow" | "blue";
}) {
  const styles =
    color === "yellow"
      ? "border-[#FFDE59]/60 text-[#8a6d00] hover:border-[#FFDE59] hover:shadow-[0_10px_24px_-12px_rgba(255,222,89,0.6)]"
      : "border-[#5CE1E6]/60 text-[#0A3D91] hover:border-[#5CE1E6] hover:shadow-[0_10px_24px_-12px_rgba(92,225,230,0.6)]";

  return (
    <div
      className={`stat-chip bg-white border ${styles} rounded-2xl px-2 py-4 text-center transition-all`}
    >
      <div className="text-xl md:text-2xl font-extrabold leading-none mb-1">
        {value}+
      </div>
      <div className="text-[0.7rem] text-slate-500 font-medium">{label}</div>
    </div>
  );
}
