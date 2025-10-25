"use client";

import React from "react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

const userReviews = [
  {
    quote:
      "Skill Bridge transformed my understanding of algorithms! The real-world ML examples helped me land my dream job at a tech startup. The Python implementations are incredibly well-structured.",
    name: "Sarah Chen",
    title: "ML Engineer at TechFlow",
  },
  {
    quote:
      "As a Java developer, I was struggling with system design concepts. The load balancing and microservices examples here are pure gold. Finally understand consistent hashing!",
    name: "Marcus Rodriguez",
    title: "Senior Backend Developer",
  },
  {
    quote:
      "The DevOps pipeline examples using JavaScript are brilliant! I've implemented similar CI/CD workflows in my company. This platform bridges theory and practice perfectly.",
    name: "Aisha Patel",
    title: "DevOps Engineer at CloudTech",
  },
  {
    quote:
      "Best DSA platform I've used! The IoT sensor processing algorithms helped me optimize our smart home systems. The Quick Select implementation saved us 40% processing time.",
    name: "David Kim",
    title: "IoT Solutions Architect",
  },
  {
    quote:
      "Coming from a non-CS background, I thought algorithms were impossible. Skill Bridge's domain-specific approach made everything click. Now I'm confidently coding in all three languages!",
    name: "Emily Johnson",
    title: "Career Changer → Software Engineer",
  },
  {
    quote:
      "The circuit breaker patterns and distributed systems examples are exactly what I needed for my microservices architecture. Excellent real-world applications of classic algorithms.",
    name: "Alex Thompson",
    title: "Principal Software Architect",
  },
];

export default function ReviewsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              What Our 
            </span>
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent ml-3">
              Engineers Say
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Join thousands of developers who've mastered DSA through real-world applications
          </p>
        </div>

        {/* Moving Cards */}
        <div className="relative">
          <InfiniteMovingCards
            items={userReviews}
            direction="right"
            speed="slow"
            className="py-8"
          />
        </div>

        {/* Stats Below Reviews */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/10">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
              98%
            </div>
            <p className="text-gray-400 text-sm sm:text-base">Success Rate</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent mb-2">
              4.9★
            </div>
            <p className="text-gray-400 text-sm sm:text-base">User Rating</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent mb-2">
              50K+
            </div>
            <p className="text-gray-400 text-sm sm:text-base">Active Users</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent mb-2">
              1M+
            </div>
            <p className="text-gray-400 text-sm sm:text-base">Problems Solved</p>
          </div>
        </div>
      </div>
    </section>
  );
}