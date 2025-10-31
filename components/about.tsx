"use client";

import { motion } from "framer-motion";
import { Code2, Lightbulb, Zap } from "lucide-react";

export default function About() {
  const stats = [
    { value: "250+", label: "LeetCode Problems Solved", icon: Code2 },
    { value: "10+", label: "Projects Completed", icon: Zap },
    { value: "7.04", label: "Current CGPA", icon: Lightbulb },
    { value: "5+", label: "Certifications Earned", icon: Code2 },
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              About <span className="text-accent">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left column - Text content */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                A passionate and detail-oriented Computer Science student
                specializing in Android and Web Development. I'm skilled in
                building efficient, scalable, and visually appealing
                applications using Kotlin, React.js, Node.js, and Firebase.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                I love creating impactful software that solves real-world
                problems while exploring new tools and frameworks. My approach
                combines technical excellence with user-centered design
                thinking.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                Currently pursuing B.Tech in Computer Science & Engineering at
                Lovely Professional University with a focus on full-stack
                development and mobile application development.
              </motion.p>
            </div>

            {/* Right column - Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-card/50 backdrop-blur-sm p-6 rounded-lg border border-border hover:border-accent hover:bg-card/80 transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <Icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-3xl font-bold text-accent mb-2">
                      {stat.value}
                    </div>
                    <p className="text-sm text-muted-foreground leading-tight">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
