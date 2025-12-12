// components/landing/features-section.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Brain,
  MessageSquare,
  BarChart3,
  Shield,
  Users,
  Zap,
  Target,
  FileText,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description:
      "Intelligent algorithm matches brands with manufacturers based on capabilities, location, and project requirements.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: MessageSquare,
    title: "Real-Time Collaboration",
    description:
      "Built-in chat, file sharing, and project management tools for seamless communication.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description:
      "Track project progress, costs, and performance with detailed analytics and insights.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Shield,
    title: "Verified Partners",
    description:
      "All manufacturers are thoroughly vetted with certifications and quality checks.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Users,
    title: "Network Effects",
    description:
      "Connect with a growing ecosystem of brands and manufacturers worldwide.",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: Zap,
    title: "Rapid Onboarding",
    description:
      "Get started in minutes with intuitive onboarding and AI-assisted setup.",
    gradient: "from-yellow-500 to-orange-500",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 mb-4">
            <Target className="h-4 w-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">
              Platform Features
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for
            <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Seamless Manufacturing
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Our platform combines cutting-edge AI with powerful collaboration
            tools to revolutionize how brands and manufacturers connect.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl group">
                <CardContent className="p-8">
                  <div
                    className={`inline-flex p-3 rounded-xl bg-linear-to-r ${feature.gradient} mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Advanced Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-linear-to-r from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 mb-6">
                <FileText className="h-4 w-4 text-blue-600 mr-2" />
                <span className="text-sm font-medium text-blue-700">
                  Advanced Capabilities
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-6">Beyond Basic Matching</h3>
              <ul className="space-y-4">
                {[
                  "AI-generated manufacturing briefs",
                  "Automated RFQ processing",
                  "Real-time production tracking",
                  "Quality control integration",
                  "Supply chain optimization",
                  "Multi-language support",
                ].map((item, index) => (
                  <li key={item} className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-blue-500 mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl opacity-10 blur-3xl" />
              <div className="relative bg-white rounded-2xl p-6 shadow-xl border">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-sm text-gray-500">Active Projects</div>
                    <div className="text-2xl font-bold text-gray-900">142</div>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { country: "United States", count: 42 },
                    { country: "Germany", count: 28 },
                    { country: "China", count: 35 },
                    { country: "Japan", count: 22 },
                  ].map((stat) => (
                    <div
                      key={stat.country}
                      className="flex items-center justify-between"
                    >
                      <span className="text-gray-700">{stat.country}</span>
                      <div className="flex items-center">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                          <div
                            className="h-full bg-linear-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${(stat.count / 142) * 100}%` }}
                          />
                        </div>
                        <span className="font-medium text-gray-900">
                          {stat.count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
