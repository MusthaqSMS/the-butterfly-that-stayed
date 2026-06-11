import { motion } from "framer-motion";

export default function Butterflies() {
  return (
    <>
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            x: [-40, 40, -40],
            y: [-20, 20, -20],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 80}%`,
            fontSize: "24px",
          }}
        >
          🦋
        </motion.div>
      ))}
    </>
  );
}