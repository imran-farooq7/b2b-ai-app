// components/landing/testimonials.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Star, Quote, Building2, Factory } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Head of Product",
    company: "EcoWear Brands",
    content:
      "We found our perfect manufacturing partner in just 3 days. The AI matching was spot-on and the communication tools made collaboration seamless.",
    rating: 5,
    type: "brand",
    image: "/testimonials/sarah.jpg",
  },
  {
    name: "Michael Chen",
    role: "Operations Director",
    company: "Precision Manufacturing Co.",
    content:
      "As a manufacturer, this platform has transformed how we find quality projects. The quality of leads is exceptional and the platform handles all the logistics.",
    rating: 5,
    type: "manufacturer",
    image: "/testimonials/michael.jpg",
  },
  {
    name: "Emma Rodriguez",
    role: "Founder & CEO",
    company: "Bloom Beauty",
    content:
      "The AI brief assistant helped us create a perfect manufacturing specification. We received 8 qualified proposals within 48 hours.",
    rating: 5,
    type: "brand",
    image: "/testimonials/emma.jpg",
  },
  {
    name: "David Kim",
    role: "General Manager",
    company: "TechFab Solutions",
    content:
      "The verification process gave our factory instant credibility with international brands. We have completed 15+ projects through the platform.",
    rating: 5,
    type: "manufacturer",
    image: "/testimonials/david.jpg",
  },
];

export default function Testimonials() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTestimonials =
    activeFilter === "all"
      ? testimonials
      : testimonials.filter((t) => t.type === activeFilter);

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center rounded-full border border-yellow-100 bg-yellow-50 px-4 py-2 mb-4">
            <Star className="h-4 w-4 text-yellow-600 mr-2" />
            <span className="text-sm font-medium text-yellow-700">
              Customer Stories
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Trusted by Industry
            <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Leaders
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Join hundreds of brands and manufacturers who have transformed their
            sourcing and production processes.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-4 mb-12">
          {[
            { id: "all", label: "All Stories", icon: null },
            { id: "brand", label: "Brands", icon: Building2 },
            { id: "manufacturer", label: "Manufacturers", icon: Factory },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {filter.icon && <filter.icon className="h-4 w-4" />}
              {filter.label}
            </button>
          ))}
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-2 border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200">
                <CardContent className="p-8">
                  <div className="flex items-start mb-6">
                    <Quote className="h-8 w-8 text-blue-200 shrink-0 mr-4" />
                    <div>
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>
                      <p className="text-gray-700 italic text-lg">
                        "{testimonial.content}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center pt-6 border-t border-gray-100">
                    <div
                      className={`h-12 w-12 rounded-full bg-linear-to-r ${
                        testimonial.type === "brand"
                          ? "from-blue-500 to-cyan-500"
                          : "from-purple-500 to-pink-500"
                      } flex items-center justify-center text-white font-bold mr-4`}
                    >
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600">{testimonial.role}</div>
                      <div className="text-sm text-gray-500">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "500+", label: "Active Companies" },
            { value: "95%", label: "Satisfaction Rate" },
            { value: "$50M+", label: "Projects Value" },
            { value: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
