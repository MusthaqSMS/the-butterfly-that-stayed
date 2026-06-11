import { motion } from "framer-motion";

export default function GoldenParticles() {
  return (
    <>
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: 4,
            height: 4,
            borderRadius: 999,
            background: "#D4AF37",
          }}
        />
      ))}
    </>
  );
}