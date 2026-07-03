import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Mail, Phone, MapPin, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ContactFormModal from "@/components/ContactFormModal";

export default function Contact() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const infoItems = [
    {
      icon: Mail,
      title: "Email Us",
      value: "stemoraeducation@gmail.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 7090000417",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value:
        "1300, 1st Cross Rd, Geethanjali Layout, HAL 3rd Stage, Bhoomi Reddy Colony, New Tippasandra, Bengaluru, Karnataka 560075, India",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Mon - Sat: 9:00 AM - 6:00 PM",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="aurora aurora-dark relative overflow-hidden py-24 md:py-28 bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white">
          <Reveal className="relative container mx-auto px-4 text-center">
            <div className="eyebrow eyebrow-dark mb-6 inline-flex">
              <Sparkles className="w-3.5 h-3.5" />
              We'd love to hear from you
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Have questions? We're here to help. Reach out to us for any
              inquiries about our programs.
            </p>
          </Reveal>
        </section>

        {/* Contact Info & CTA */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <Reveal>
                <div>
                  <h2 className="text-3xl font-extrabold mb-9 text-slate-900 tracking-tight">
                    Get in Touch
                  </h2>
                  <div className="space-y-7">
                    {infoItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.title} className="flex items-start gap-4">
                          <div className="icon-tile w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-[#0A3D91]" />
                          </div>
                          <div>
                            <h3 className="font-bold text-base text-slate-900 mb-0.5">
                              {item.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                              {item.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="card-premium border-glow bg-gradient-to-br from-primary/[0.07] to-secondary/[0.08] p-10 rounded-3xl border border-slate-200/70 text-center">
                  <div className="icon-tile w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-6 h-6 text-[#0A3D91]" />
                  </div>
                  <h3 className="text-2xl font-extrabold mb-3 text-slate-900">
                    Ready to Start?
                  </h3>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    Book a free trial class or inquire about our upcoming
                    robotics workshops.
                  </p>
                  <Button
                    onClick={() => setContactModalOpen(true)}
                    className="btn-premium w-full py-6 h-14 text-base font-bold rounded-full bg-primary hover:bg-primary/90 text-white"
                  >
                    Book Free Class
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ContactFormModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        formType="book_free_class"
      />
    </div>
  );
}
