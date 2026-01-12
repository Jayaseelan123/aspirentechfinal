import React from "react";
import { Link } from "react-router-dom";
import {
  Bot,
  Zap,
  Settings,
  BarChart3,
  ArrowRight,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

import BotzupLogo from "@/assets/botzup.png";
import BotzupHeroV2 from "@/assets/WhatsApp-Automation.webp";
import LeadGenTopicImg from "@/assets/botzup-lead-generation.jpg";
import EcommerceTopicImg from "@/assets/botzup-ecommerce.jpg";
import CustomerSupportTopicImg from "@/assets/botzup-customer-support.jpg";

const Botzup = () => {
  const features = [
    "Intelligent Chatbot Builder",
    "Multi-Channel Integration",
    "Advanced Analytics Dashboard",
    "Custom Workflow Automation",
    "Lead Management System",
    "Real-time Performance Tracking",
  ];

  const benefits = [
    {
      icon: Bot,
      title: "Smart Automation",
      description:
        "AI-powered bots that understand context and provide intelligent responses",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Instant responses and quick setup to get you running in minutes",
    },
    {
      icon: Settings,
      title: "Easy Configuration",
      description:
        "Drag-and-drop interface for building complex automation workflows",
    },
    {
      icon: BarChart3,
      title: "Detailed Analytics",
      description:
        "Comprehensive insights into bot performance and user interactions",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-r from-blue-500 to-green-400 text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center relative z-10">
          {/* LEFT */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="mb-8 flex flex-col items-center lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
              <div className="bg-white p-2 px-4 rounded-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center">
                <img
                  src={BotzupLogo}
                  alt="Botzup Logo"
                  className="h-12 md:h-16 w-auto object-contain"
                />
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight">
                <span className="text-white">botzup</span>
              </h1>
            </div>

            <p className="text-xl text-white/90 max-w-xl leading-relaxed mb-10">
              AI-powered business automation platform that transforms customer
              interactions and streamlines operations using intelligent chatbots
              and workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-blue-600 font-bold shadow-xl hover:scale-105 transition-all"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>

              <a
                href="https://botzup.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-white font-bold hover:bg-white hover:text-blue-600 transition-all"
              >
                Visit Website
                <ExternalLink className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative order-1 lg:order-2">
            <div className="absolute -inset-10 bg-white/20 blur-3xl rounded-full" />
            <div className="relative h-[520px] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <img
                src={BotzupHeroV2}
                alt="Botzup Automation"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl text-blue-600 hidden md:block">
              <Bot className="w-12 h-12" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="text-center mb-12">
          <h3 className="text-4xl lg:text-5xl font-extrabold">
            Automate with{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Intelligence
            </span>
          </h3>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              botzup revolutionizes how businesses interact with customers using
              AI automation, 24/7 support, and powerful workflows.
            </p>

            <div className="space-y-4">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {benefits.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white shadow-lg text-center hover:shadow-xl transition-all"
              >
                <item.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">
              Perfect For Every Business
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From support to sales, botzup adapts to your workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Customer Support",
                img: CustomerSupportTopicImg,
                desc: "Instant replies, ticket routing, and seamless escalation.",
              },
              {
                title: "Lead Generation",
                img: LeadGenTopicImg,
                desc: "Capture, qualify, and nurture leads automatically.",
              },
              {
                title: "E-commerce",
                img: EcommerceTopicImg,
                desc: "Product discovery, order tracking, and recommendations.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="h-48">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Automate Your Business?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of businesses using botzup to scale operations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-green-400 text-white font-semibold hover:scale-105 transition-all"
            >
              Start Free Trial <ArrowRight className="inline ml-2 w-5 h-5" />
            </Link>

            <a
              href="https://botzup.net"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border font-semibold hover:bg-gray-100 transition-all"
            >
              View Demo <ExternalLink className="inline ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Botzup;
