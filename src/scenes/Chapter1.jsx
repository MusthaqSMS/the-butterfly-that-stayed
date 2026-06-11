import { motion } from "framer-motion";
import ContinueButton from "../components/common/ContinueButton";

export default function Chapter1({ onContinue }) {
return (
<div
style={{
minHeight: "100vh",
background:
"radial-gradient(circle at center, #2b0f18 0%, #080808 70%)",
color: "white",
display: "flex",
flexDirection: "column",
justifyContent: "center",
alignItems: "center",
padding: "30px",
overflow: "hidden",
position: "relative",
}}
>
<motion.div
animate={{
scale: [1, 1.08, 1],
}}
transition={{
duration: 8,
repeat: Infinity,
}}
style={{
position: "absolute",
width: 500,
height: 500,
borderRadius: "50%",
background:
"rgba(212,175,55,0.08)",
filter: "blur(100px)",
}}
/>


  <motion.h1
    initial={{
      opacity: 0,
      y: -40,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      duration: 1.5,
    }}
    style={{
      fontSize: "clamp(2rem,5vw,4rem)",
      color: "#F7E7B4",
      marginBottom: "25px",
      textShadow:
        "0 0 20px rgba(212,175,55,0.7)",
      zIndex: 2,
      textAlign: "center",
    }}
  >
    The First Spark ✨
  </motion.h1>

  <motion.img
    src="/images/chapter1/first-spark.jpg"
    initial={{
      opacity: 0,
      scale: 0.85,
    }}
    animate={{
      opacity: 1,
      scale: 1,
    }}
    transition={{
      duration: 2,
    }}
    whileHover={{
      scale: 1.03,
    }}
    style={{
      width: "90vw",
      maxWidth: "380px",
      borderRadius: "24px",
      boxShadow:
        "0 0 40px rgba(212,175,55,0.35)",
      zIndex: 2,
    }}
  />

  <motion.div
    initial={{
      opacity: 0,
      y: 30,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      delay: 1,
      duration: 1.5,
    }}
    style={{
      marginTop: "15px",
      padding: "10px 18px",
      background:
        "rgba(255,255,255,.08)",
      borderRadius: "12px",
      color: "#F7E7B4",
      fontSize: ".9rem",
      zIndex: 2,
    }}
  >
    📸 Memory #1 — The day everything started.
  </motion.div>

  <motion.div
    initial={{
      opacity: 0,
      y: 30,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      delay: 1.2,
      duration: 1.5,
    }}
    style={{
      marginTop: "25px",
      maxWidth: "700px",
      textAlign: "center",
      padding: "22px",
      width: "90vw",
      borderRadius: "20px",
      background:
        "rgba(255,255,255,0.05)",
      backdropFilter: "blur(10px)",
      border:
        "1px solid rgba(255,255,255,0.08)",
      zIndex: 2,
    }}
  >
    <p
      style={{
        fontSize:
          "clamp(1rem,2.5vw,1.2rem)",
        lineHeight: 1.9,
        color: "#f5e7c1",
      }}
    >
      I didn't know it then.
      <br />
      <br />
      To me, it was just another day.
      <br />
      Another conversation.
      <br />
      Another moment.
      <br />
      <br />
      Nothing felt different.
      <br />
      At least that's what I thought.
      <br />
      <br />
      Because looking back now...
      <br />
      that ordinary moment became
      the beginning of every beautiful
      memory you're about to see.
      <br />
      <br />
      And if I could go back and relive
      that day again...
      <br />
      I'd still choose to meet you.
      ❤️
    </p>

    <motion.div
      animate={{
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
      style={{
        marginTop: "20px",
        color: "#D4AF37",
        fontSize: "0.95rem",
      }}
    >
      Fun Fact:
      <br />
      I had absolutely no idea
      you were about to become
      this important to me 😌❤️
    </motion.div>
  </motion.div>

  <div
    style={{
      marginTop: "30px",
      zIndex: 2,
    }}
  >
    <ContinueButton
      text="🦋 Let's See What Happened Next"
      onClick={onContinue}
    />
  </div>
</div>


);
}
