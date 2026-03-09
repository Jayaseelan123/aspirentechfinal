import { useState } from "react";
import { PopupModal } from "react-calendly";
import {
  ArrowRight,
  FileText,
  Target,
  TrendingUp,
  Users,
  BookOpen,
  CheckCircle,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import socialMediaImg from "@/assets/social-media-content.jpg";

const ContentMarketing = () => {
  const [open, setOpen] = useState(false);

  const benefits = [
    "Improved search engine rankings and organic traffic",
    "Enhanced brand authority and thought leadership",
    "Higher engagement rates across all channels",
    "Cost-effective lead generation",
    "Long-term sustainable marketing results",
    "Better customer education and retention",
  ];

  /* ✅ ORDER FIXED AS REQUESTED */
  const contentTypes = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Social Media Content",
      description:
        "Engaging posts and campaigns tailored for each social platform",
      image: socialMediaImg,
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Video Content",
      description:
        "Compelling video content for improved engagement and conversions",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600",
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Blog Content",
      description:
        "SEO-optimized blog posts that educate, engage, and convert your audience",
      image:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "Ebooks & Whitepapers",
      description:
        "In-depth resources that establish authority and generate quality leads",
      image:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Strategy Development",
      description:
        "We analyze your audience and create a comprehensive content strategy",
    },
    {
      step: "02",
      title: "Content Creation",
      description:
        "Our expert writers create high-quality, SEO-optimized content",
    },
    {
      step: "03",
      title: "Distribution",
      description:
        "Strategic distribution across multiple channels for maximum reach",
    },
    {
      step: "04",
      title: "Performance Analysis",
      description:
        "Continuous monitoring and optimization for better results",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative py-28 bg-gradient-to-r from-blue-600 to-green-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-5 py-2 bg-white/20 rounded-full mb-6 border border-white/30">
                <Globe className="w-4 h-4 mr-2" />
                Strategic Content Marketing
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Content Marketing <br /> That Converts
              </h1>
              <p className="text-xl mb-10 max-w-xl text-white/90">
                Create compelling content that builds trust, drives engagement,
                and converts visitors into loyal customers.
              </p>
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-green-100 font-bold px-8 py-6 rounded-xl"
                >
                  Start Content Strategy
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2340&auto=format&fit=crop"
                alt="Content Marketing"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC PROCESS SECTION (FROM IMAGE) */}
      <section className="py-24 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Content Excellence Process</h2>
            <p className="text-lg text-muted-foreground">A systematic approach to creating content that drives business growth.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <div
                key={index}
                className="relative p-8 bg-white border border-gray-100 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden"
              >
                <div className="absolute -right-4 -top-2 text-8xl font-black text-blue-500/10 transition-all group-hover:text-blue-500/20 group-hover:scale-110">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT TYPES */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Content That Drives Results
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              High-impact content designed to engage, educate, and convert
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contentTypes.map((type, index) => (
              <Card
                key={index}
                className="bg-white border-0 shadow-card hover:shadow-glow transition-all overflow-hidden group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <CardHeader className="text-center relative -mt-10">
                  <div className="mx-auto mb-4 p-3 bg-white rounded-full w-fit shadow-lg">
                    {type.icon}
                  </div>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-center">
                    {type.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* BENEFITS */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Content Marketing Works
            </h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-gradient-card rounded-lg"
                >
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-primary p-8 rounded-2xl text-white">
            <Users className="h-12 w-12 mb-6" />
            <h3 className="text-2xl font-bold mb-4">
              Build Your Content Empire
            </h3>
            <Button
              variant="secondary"
              size="lg"
              className="w-full"
              onClick={() => setOpen(true)}
            >
              Book Demo <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Transform Your Content Strategy?
        </h2>
        <Link to="/contact">
          <Button size="lg" className="bg-gradient-primary">
            Start Content Strategy
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>

      {/* CALENDLY */}
      <PopupModal
        url="https://calendly.com/abskrishnagiri/30min"
        open={open}
        onModalClose={() => setOpen(false)}
        rootElement={document.getElementById("root")}
      />
    </div>
  );
};

export default ContentMarketing;
