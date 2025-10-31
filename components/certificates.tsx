// "use client"

// import { motion } from "framer-motion"
// import { Award, ExternalLink } from "lucide-react"

// const certificates = [
//   { name: "HackerRank", issuer: "HackerRank", color: "from-blue-500/20 to-cyan-500/20" },
//   { name: "Coursera", issuer: "Coursera", color: "from-orange-500/20 to-red-500/20" },
//   { name: "NPTEL", issuer: "NPTEL", color: "from-purple-500/20 to-pink-500/20" },
//   { name: "Cybrary", issuer: "Cybrary", color: "from-green-500/20 to-teal-500/20" },
//   { name: "Google Cloud", issuer: "Google", color: "from-red-500/20 to-yellow-500/20" },
//   { name: "AWS Fundamentals", issuer: "Amazon", color: "from-orange-500/20 to-amber-500/20" },
// ]

// export default function Certificates() {
//   return (
//     <section id="certificates" className="py-20 px-4 bg-gradient-to-b from-background via-card/20 to-background">
//       <div className="max-w-6xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold">
//               <span className="text-accent">Certifications</span>
//             </h2>
//             <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {certificates.map((cert, idx) => (
//               <motion.div
//                 key={cert.name}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: idx * 0.08 }}
//                 viewport={{ once: true }}
//                 className="group relative h-full"
//               >
//                 {/* Gradient background glow */}
//                 <div
//                   className={`absolute inset-0 bg-gradient-to-br ${cert.color} rounded-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300 blur-xl`}
//                 />

//                 <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 text-center hover:border-accent transition-all duration-300 h-full flex flex-col items-center justify-center">
//                   <motion.div
//                     initial={{ scale: 1 }}
//                     whileHover={{ scale: 1.1 }}
//                     transition={{ duration: 0.3 }}
//                     className="mb-4"
//                   >
//                     <Award className="text-accent w-12 h-12" />
//                   </motion.div>

//                   <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">{cert.name}</h3>
//                   <p className="text-muted-foreground text-sm">{cert.issuer}</p>

//                   <div className="mt-4 pt-4 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <ExternalLink className="w-4 h-4 text-accent/50 mx-auto" />
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.5 }}
//             viewport={{ once: true }}
//             className="mt-16 text-center p-8 bg-card/30 rounded-lg border border-border/50"
//           >
//             <p className="text-muted-foreground max-w-2xl mx-auto">
//               I continuously pursue certifications to stay updated with the latest technologies and industry best
//               practices, ensuring expertise in cutting-edge tools and frameworks.
//             </p>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }

"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    name: "Java",
    issuer: "HackerRank • February 2025",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "Cloud Computing Certification",
    issuer: "NPTEL • December 2024",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    name: "Programming Fundamentals in Kotlin",
    issuer: "Coursera • November 2024",
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    name: "Google Cybersecurity",
    issuer: "Coursera • July 2024",
    color: "from-green-500/20 to-teal-500/20",
  },
  {
    name: "Introduction to Android Mobile Application Development",
    issuer: "Coursera • July 2024",
    color: "from-yellow-500/20 to-lime-500/20",
  },
  {
    name: "ComTIA Linux+ XKO-005",
    issuer: "Cybrary • May 2024",
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    name: "The Bits and Bytes of Computer Networking",
    issuer: "Google (Coursera) • November 2023",
    color: "from-indigo-500/20 to-blue-500/20",
  },
  {
    name: "Data Structures and Algorithms",
    issuer: "NeoColab (LPU) • November 2023",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    name: "C++ Programming",
    issuer: "NeoColab (LPU) • November 2023",
    color: "from-sky-500/20 to-blue-400/20",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-20 px-4 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Section Heading */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-accent">Certifications</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          </div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="group relative h-full"
              >
                {/* Gradient background glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} rounded-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300 blur-xl`}
                />

                <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 text-center hover:border-accent transition-all duration-300 h-full flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="mb-4"
                  >
                    <Award className="text-accent w-12 h-12" />
                  </motion.div>

                  <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{cert.issuer}</p>

                  <div className="mt-4 pt-4 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4 text-accent/50 mx-auto" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 text-center p-8 bg-card/30 rounded-lg border border-border/50"
          >
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I continuously pursue certifications to stay updated with the
              latest technologies and industry best practices, ensuring
              expertise in cutting-edge tools and frameworks.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
