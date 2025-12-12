// components/landing/hero-section.tsx
"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-purple-50" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-700">
                AI-Powered Manufacturing Platform
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-gray-900">Connect Brands with</span>
              <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                <TypeAnimation
                  sequence={[
                    "Manufacturers",
                    2000,
                    "Suppliers",
                    2000,
                    "Factories",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              The intelligent B2B platform that uses AI to match brands with
              verified manufacturers. Streamline sourcing, accelerate
              production, and build lasting partnerships.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/register">
                <Button
                  size="lg"
                  className="group bg-linear-to-r from-blue-600 to-purple-600 hover:opacity-90"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="border-2">
                  <Zap className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">
                  Verified Manufacturers
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">95%</div>
                <div className="text-sm text-gray-600">Faster Sourcing</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">$10M+</div>
                <div className="text-sm text-gray-600">Projects Funded</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl border border-gray-200 bg-white shadow-2xl overflow-hidden">
              {/* Dashboard header */}
              <div className="border-b border-gray-200 bg-gray-50 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    AI Matching Dashboard
                  </div>
                  <div className="h-8 w-8 rounded-full bg-linear-to-r from-blue-500 to-purple-500" />
                </div>
              </div>

              {/* Dashboard content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                    <div className="text-sm text-blue-600 mb-2">
                      Active Briefs
                    </div>
                    <div className="text-2xl font-bold text-gray-900">12</div>
                  </div>
                  <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                    <div className="text-sm text-purple-600 mb-2">
                      AI Matches
                    </div>
                    <div className="text-2xl font-bold text-gray-900">24</div>
                  </div>
                </div>

                {/* Manufacturer cards */}
                <div className="space-y-4">
                  {[
                    {
                      name: "Precision Manufacturing Co.",
                      match: 98,
                      location: "Shenzhen, China",
                    },
                    {
                      name: "EcoTech Productions",
                      match: 92,
                      location: "Berlin, Germany",
                    },
                    {
                      name: "Quality Fabricators Inc.",
                      match: 87,
                      location: "Chicago, USA",
                    },
                  ].map((manufacturer, index) => (
                    <motion.div
                      key={manufacturer.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                      <div>
                        <div className="font-medium text-gray-900">
                          {manufacturer.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {manufacturer.location}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="text-lg font-bold text-gray-900">
                          {manufacturer.match}%
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* AI Assistant */}
                <div className="mt-6 p-4 bg-linear-to-r from-blue-50 to-purple-50 rounded-xl">
                  <div className="flex items-center mb-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mr-3">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div className="font-medium text-gray-900">
                      AI Assistant
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    Found 3 perfect matches for your eco-friendly packaging
                    project
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg border"
            >
              <div className="text-sm font-medium text-gray-900">
                AI Match Score
              </div>
              <div className="text-3xl font-bold text-blue-600">98%</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg border"
            >
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-linear-to-r from-green-400 to-blue-500 flex items-center justify-center mr-3">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Live Chat</div>
                  <div className="text-sm text-gray-500">3 active</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
