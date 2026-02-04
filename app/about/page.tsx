"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Users, Award, Zap, Shield, TrendingUp } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Mission Driven",
      description: "We're committed to delivering solutions that make a real impact on your business success.",
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Visionary Approach",
      description: "Always looking ahead to anticipate trends and provide future-proof solutions.",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Client Focused",
      description: "Your success is our success. We build lasting partnerships based on trust.",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Collaborative Spirit",
      description: "We work closely with you every step of the way to ensure perfect alignment.",
    },
  ];

  const team = [
    { name: "Sarah Johnson", role: "CEO & Founder", experience: "15+ years", color: "from-purple-400 to-pink-400" },
    { name: "Michael Chen", role: "CTO", experience: "12+ years", color: "from-blue-400 to-cyan-400" },
    { name: "Emily Rodriguez", role: "Design Director", experience: "10+ years", color: "from-pink-400 to-rose-400" },
    { name: "David Kim", role: "Lead Developer", experience: "8+ years", color: "from-green-400 to-emerald-400" },
  ];

  const achievements = [
    { icon: <Award className="w-6 h-6" />, text: "Best SaaS Platform 2024" },
    { icon: <Zap className="w-6 h-6" />, text: "Fastest Growing Startup" },
    { icon: <Shield className="w-6 h-6" />, text: "ISO 27001 Certified" },
    { icon: <TrendingUp className="w-6 h-6" />, text: "500% YoY Growth" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent"></div>
        <div className="absolute inset-0 grid-bg opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Us
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              We're a team of passionate innovators dedicated to transforming businesses through technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-white">Our Story</h2>
              <p className="text-gray-400 mb-4 text-lg leading-relaxed">
                Founded in 2010, we started with a simple mission: to help businesses leverage technology to achieve their goals. What began as a small team of developers has grown into a full-service digital agency.
              </p>
              <p className="text-gray-400 mb-4 text-lg leading-relaxed">
                Over the years, we've had the privilege of working with hundreds of clients across various industries, from startups to Fortune 500 companies. Each project has taught us valuable lessons and helped us refine our approach.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Today, we're proud to be recognized as industry leaders, but we remain committed to the values that got us here: innovation, integrity, and an unwavering focus on client success.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm border border-white/10 rounded-3xl p-10"
            >
              <h3 className="text-3xl font-bold mb-8 text-white">By the Numbers</h3>
              <div className="space-y-8">
                <div>
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">500+</div>
                  <div className="text-gray-400 mt-2">Successful Projects</div>
                </div>
                <div>
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">50+</div>
                  <div className="text-gray-400 mt-2">Expert Team Members</div>
                </div>
                <div>
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">15+</div>
                  <div className="text-gray-400 mt-2">Years of Excellence</div>
                </div>
                <div>
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">98%</div>
                  <div className="text-gray-400 mt-2">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all"
              >
                <div className="text-purple-400 flex justify-center mb-3">{achievement.icon}</div>
                <p className="text-gray-300 text-sm">{achievement.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 text-white">Our Values</h2>
            <p className="text-xl text-gray-400">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:border-purple-500/50 transition-all group"
              >
                <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-white">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 text-white">Leadership Team</h2>
            <p className="text-xl text-gray-400">Meet the experts driving our vision forward</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className={`w-32 h-32 bg-gradient-to-br ${member.color} rounded-full mx-auto mb-4 group-hover:scale-110 transition-transform`}></div>
                <h3 className="text-xl font-semibold mb-1 text-white">{member.name}</h3>
                <p className="text-purple-400 mb-1">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
