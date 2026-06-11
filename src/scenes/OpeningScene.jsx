import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function OpeningScene({ onEnter }) {
const [step, setStep] = useState(0);

const messages = [
"Every story has a beginning...",
"Some begin with a hello...",
"Ours began with a smile..."
];

useEffect(() => {
if (step >= messages.length) return;

 
const timer = setTimeout(() => {
  setStep((prev) => prev + 1);
}, 4000);

return () => clearTimeout(timer);
 

}, [step]);

if (step < messages.length) {
return (
<div
style={{
position: "relative",
height: "100vh",
width: "100%",
overflow: "hidden",
display: "flex",
justifyContent: "center",
alignItems: "center"
}}
>
<video
autoPlay
muted
loop
playsInline
style={{
position: "absolute",
top: 0,
left: 0,
width: "100%",
height: "100%",
objectFit: "cover"
}}
> <source src="/videos/intro.mp4" type="video/mp4" /> </video>

 
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.45)"
      }}
    />

    <AnimatePresence mode="wait">
      <motion.h1
        key={step}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 1.8 }}
        style={{
          position: "relative",
          zIndex: 2,
          color: "#F7E7B4",
          fontSize: "clamp(2rem, 5vw, 4rem)",
          textAlign: "center",
          padding: "0 20px",
          maxWidth: "900px",
          textShadow:
            "0 0 15px rgba(212,175,55,0.8), 0 0 30px rgba(212,175,55,0.4)"
        }}
      >
        {messages[step]}
      </motion.h1>
    </AnimatePresence>
  </div>
);
 

}

return (
<div
style={{
height: "100vh",
background:
"linear-gradient(to top, #050505, #2b0f18, #5A1022, #D4AF37)",
display: "flex",
justifyContent: "center",
alignItems: "center",
flexDirection: "column",
color: "white",
textAlign: "center",
padding: "20px"
}}
>
<motion.h1
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 2 }}
style={{
fontSize: "clamp(2.2rem, 5vw, 4rem)",
color: "#F7E7B4",
textShadow:
"0 0 15px rgba(212,175,55,0.8), 0 0 30px rgba(212,175,55,0.5)"
}}
>
And this is the story of us...
</motion.h1>

 
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1, duration: 2 }}
    style={{
      marginTop: "15px",
      fontSize: "1.1rem",
      color: "#f5e7c1"
    }}
  >
    A journey written by fate, carried by memories, and held together by love.
  </motion.p>

  <motion.button
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    onClick={onEnter}
    style={{
      marginTop: "35px",
      padding: "18px 40px",
      borderRadius: "999px",
      border: "2px solid #D4AF37",
      background: "rgba(255,255,255,0.08)",
      color: "#F7E7B4",
      fontSize: "1.1rem",
      fontWeight: "600",
      cursor: "pointer",
      backdropFilter: "blur(10px)",
      boxShadow: "0 0 25px rgba(212,175,55,0.4)"
    }}
  >
    ❤️ Enter Our Story ❤️
  </motion.button>
</div>
 

);
}
