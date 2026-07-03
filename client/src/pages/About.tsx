import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Users, Target, Award, BookOpen, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="aurora aurora-dark relative overflow-hidden py-24 md:py-28 bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white">
          <Reveal className="relative container mx-auto px-4 text-center">
            <div className="eyebrow eyebrow-dark mb-6 inline-flex">
              <Sparkles className="w-3.5 h-3.5" />
              About Stemora
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Building tomorrow's <br className="hidden md:block" />
              innovators, today.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Empowering the next generation of innovators through hands-on
              STEM and robotics education.
            </p>
          </Reveal>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <Reveal>
                <div className="card-premium border border-slate-200/80 p-9 rounded-3xl bg-gradient-to-br from-primary/[0.06] to-white h-full">
                  <div className="icon-tile w-14 h-14 bg-primary/12 rounded-2xl flex items-center justify-center mb-7">
                    <Target className="w-7 h-7 text-[#0A3D91]" />
                  </div>
                  <h2 className="text-2xl font-extrabold mb-4 text-slate-900">
                    Our Mission
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    To provide high-quality, accessible STEM education that
                    inspires curiosity, fosters creativity, and equips
                    students with the technical skills needed to thrive in a
                    rapidly evolving technological landscape.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="card-premium border border-slate-200/80 p-9 rounded-3xl bg-gradient-to-br from-secondary/[0.1] to-white h-full">
                  <div className="icon-tile w-14 h-14 bg-secondary/25 rounded-2xl flex items-center justify-center mb-7">
                    <Award className="w-7 h-7 text-[#8a6d00]" />
                  </div>
                  <h2 className="text-2xl font-extrabold mb-4 text-slate-900">
                    Our Vision
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    To be a global leader in robotics education, creating a
                    community of young problem-solvers who use technology to
                    build a better, more sustainable future for everyone.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <Reveal className="flex flex-col items-center text-center mb-16">
              <span className="eyebrow mb-5">
                <span className="eyebrow-dot" />
                Why Stemora
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Why Choose Stemora?
              </h2>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-7">
              {[
                {
                  icon: Users,
                  title: "Expert Mentors",
                  desc: "Learn from industry professionals and experienced R&D Engineers.",
                },
                {
                  icon: BookOpen,
                  title: "Practical Learning",
                  desc: "Hands-on projects that bridge the gap between theory and practice.",
                },
                {
                  icon: Award,
                  title: "Recognized Excellence",
                  desc: "Our students consistently excel in national and international competitions.",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={i * 0.08}>
                    <div className="card-premium border-glow border border-slate-200/70 bg-white rounded-3xl p-8 text-center h-full">
                      <div className="icon-tile w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Icon className="w-8 h-8 text-[#0A3D91]" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
