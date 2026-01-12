import React from "react";
import { Link } from "react-router-dom";
import {
  User,
  Crown,
  Camera,
  Megaphone,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const PersonalBranding = () => {
  const brandingServices = [
    "Brand Identity Development",
    "Professional Photography & Videography",
    "Social Media Strategy & Management",
    "Content Creation & Storytelling",
    "LinkedIn Profile Optimization",
    "Personal Website Development",
    "Thought Leadership Positioning",
    "Crisis Management & Reputation",
  ];

  const brandingSteps = [
    {
      icon: User,
      title: "Brand Discovery",
      description:
        "Deep dive into your personality, values, goals, and unique value proposition to define your authentic brand identity.",
      color: "primary",
    },
    {
      icon: Sparkles,
      title: "Visual Identity",
      description:
        "Create stunning visuals, professional photos, and consistent design elements that reflect your brand personality.",
      color: "accent",
    },
    {
      icon: Megaphone,
      title: "Content Strategy",
      description:
        "Develop compelling content that tells your story and positions you as an industry thought leader.",
      color: "success",
    },
    {
      icon: Crown,
      title: "Authority Building",
      description:
        "Establish your expertise through strategic content, speaking opportunities, and media coverage.",
      color: "primary",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5">
      {/* HERO SECTION */}
      <section className="relative py-28 bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center px-6 py-3 bg-white/20 rounded-full font-semibold mb-8 border border-white/30">
                <Crown className="w-5 h-5 mr-2" />
                Transform Your Professional Image
              </div>

              <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.25]">
                Build Your
                <br />
                <span className="block pb-2">Own Brand</span>
              </h1>

              <p className="text-xl text-white/90 mb-12 leading-relaxed">
                Stand out in your industry with a powerful personal brand that
                attracts opportunities, builds trust, and positions you as the
                go-to expert in your field.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center bg-white text-blue-600 hover:bg-green-100 px-8 py-4 rounded-xl font-bold shadow-lg transition-transform hover:scale-105"
              >
                Start Branding Now <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>

            {/* RIGHT */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop"
                  alt="Personal Branding"
                  className="w-full max-h-[600px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl lg:text-6xl font-extrabold leading-[1.25]">
              Your Success Starts with
              <br />
              <span className="block text-gradient pb-2">
                Strategic Branding
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2 space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                In today's competitive landscape, your personal brand is your
                most valuable asset. We help professionals build authentic
                brands that open doors to new opportunities.
              </p>

              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {brandingServices.map((service, idx) => (
                  <li key={idx}>{service}</li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-8">
              <h3 className="text-3xl font-bold text-center">
                Our Proven 4-Step Process
              </h3>

              {brandingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="p-6 rounded-2xl border bg-blue-500/5 border-blue-500/20"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center bg-blue-500/20 rounded-lg">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xl mb-2">
                          {index + 1}. {step.title}
                        </h4>
                        <p className="text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 text-center bg-white">
        <Camera className="w-20 h-20 mx-auto mb-8 text-blue-600" />
        <h2 className="text-5xl font-bold mb-6 leading-[1.25]">
          Ready to Become the Authority in Your Industry?
        </h2>
        <p className="text-xl opacity-80 mb-10 max-w-3xl mx-auto">
          Build a personal brand that attracts opportunities, clients, and
          recognition.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center bg-gradient-to-r from-blue-500 to-green-400 text-white px-6 py-3 rounded-md font-semibold"
        >
          Book Strategy Call <ArrowRight className="w-5 h-5 ml-2" />
        </Link>
      </section>
    </div>
  );
};

export default PersonalBranding;
