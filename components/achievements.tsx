"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Star, Zap } from "lucide-react";

const achievements = [
  {
    text: "Top 11-50% students at LPU for academics and extracurriculars",
    icon: Trophy,
  },
  { text: "Solved 250+ problems on LeetCode", icon: Zap },
  { text: "Earned C++ Badge on HackerRank", icon: Star },
  { text: "Rank 1 on HackerRank Leaderboard", icon: Award },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 px-4 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-accent">Achievements</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, idx) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  {/* Background glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

                  <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 flex gap-4 hover:border-accent transition-all duration-300 h-full">
                    <div className="flex-shrink-0 pt-1">
                      <div className="p-2 bg-primary/20 group-hover:bg-primary/30 rounded-lg transition-colors">
                        <Icon
                          className="text-accent group-hover:scale-110 transition-transform"
                          size={24}
                        />
                      </div>
                    </div>
                    <p className="text-lg text-foreground leading-relaxed group-hover:text-accent transition-colors duration-200">
                      {achievement.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
