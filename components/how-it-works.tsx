// components/landing/how-it-works.tsx
"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Play,
  UserPlus,
  Search,
  Handshake,
  Rocket,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Sign up as a brand or manufacturer and complete your profile with detailed requirements or capabilities.",
    color: "blue",
  },
  {
    step: "02",
    icon: Search,
    title: "AI Match Discovery",
    description:
      "Our AI analyzes thousands of data points to find perfect matches based on your specific needs.",
    color: "purple",
  },
  {
    step: "03",
    icon: Handshake,
    title: "Connect & Collaborate",
    description:
      "Use our built-in tools to communicate, share files, and negotiate terms directly on the platform.",
    color: "green",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Launch Production",
    description:
      "Kick off your project with full transparency, tracking, and quality assurance throughout.",
    color: "orange",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 bg-linear-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Simple, Powerful
            <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Workflow
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            From discovery to delivery, our platform makes manufacturing
            collaboration effortless.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline connector */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-linear-to-r from-blue-200 via-purple-200 to-green-200 transform -translate-y-1/2" />

          <div className="grid lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Card className="border-2 border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                  <CardContent className="p-8">
                    <div
                      className={`inline-flex items-center justify-center h-14 w-14 rounded-full bg-linear-to-r from-${step.color}-500 to-${step.color}-600 mb-6`}
                    >
                      <step.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="text-sm font-semibold text-gray-500 mb-2">
                      Step {step.step}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 mb-6">{step.description}</p>

                    {/* Progress indicators */}
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4].map((num) => (
                        <div
                          key={num}
                          className={`h-2 rounded-full ${
                            num <= parseInt(step.step)
                              ? `bg-${step.color}-500`
                              : "bg-gray-200"
                          }`}
                          style={{
                            width:
                              num === parseInt(step.step) ? "2rem" : "0.75rem",
                          }}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Step number badge */}
                <div
                  className={`absolute -top-4 -right-4 h-10 w-10 rounded-full bg-linear-to-r from-${step.color}-500 to-${step.color}-600 flex items-center justify-center text-white font-bold shadow-lg`}
                >
                  {step.step}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Demo Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-12 items-center p-12">
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">
                  See Our Platform in Action
                </h3>
                <p className="text-blue-100 mb-8">
                  Watch a quick demo to see how Manufactura Connect transforms
                  manufacturing partnerships with AI-powered matching and
                  real-time collaboration.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/register">
                    <Button
                      size="lg"
                      className="bg-white text-blue-600 hover:bg-gray-100"
                    >
                      Start Free Trial
                    </Button>
                  </Link>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white bg-white/10"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Watch Demo
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-video bg-black/20 rounded-2xl overflow-hidden border-4 border-white/20">
                  {/* Video placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform">
                      <Play className="h-10 w-10 text-white" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-sm text-white">2:45</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 grid md:grid-cols-3 gap-8"
        >
          {[
            {
              title: "70% Faster Matchmaking",
              description:
                "Reduce sourcing time from weeks to hours with AI-powered matching",
            },
            {
              title: "95% Satisfaction Rate",
              description:
                "Higher quality matches lead to more successful partnerships",
            },
            {
              title: "50% Cost Reduction",
              description:
                "Eliminate middlemen and optimize manufacturing costs",
            },
          ].map((benefit, index) => (
            <div key={benefit.title} className="text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-linear-to-r from-blue-50 to-purple-50 mb-6 mx-auto">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold mb-3">{benefit.title}</h4>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
