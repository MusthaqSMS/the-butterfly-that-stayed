import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Chapter4({ onContinue }) {
const images = [
"/images/chapter4/metro1.jpg",
"/images/chapter4/metro2.jpg",
];

const captions = [
"Just another metro ride. Just another beautiful memory. ❤️",
"The destination changed. My favorite travel partner never did. 🚇❤️",
];

const [current, setCurrent] = useState(0);

useEffect(() => {
const interval = setInterval(() => {
setCurrent((prev) =>
prev === images.length - 1 ? 0 : prev + 1
);
}, 5000);


return () => clearInterval(interval);


}, []);

return (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 1.2 }}
style={{
minHeight: "100vh",
background:
"linear-gradient(180deg,#080808,#200710,#080808)",
position: "relative",
color: "white",
overflow: "hidden",
}}
> <TrainLights />


  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "30px 20px",
    }}
  >
    <motion.h1
      initial={{
        y: -30,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      style={{
        color: "#F7E7B4",
        fontSize:
          "clamp(2rem,5vw,3.5rem)",
        textAlign: "center",
        marginBottom: "20px",
        textShadow:
          "0 0 20px rgba(212,175,55,.4)",
      }}
    >
      Our Metro Memories 🚇
    </motion.h1>

    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "900px",
        height: "55vh",
        minHeight: "320px",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={images[current]}
          src={images[current]}
          initial={{
            opacity: 0,
            scale: 1.08,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
          }}
          transition={{
            duration: 1.5,
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "30px",
            boxShadow:
              "0 0 40px rgba(212,175,55,.25)",
          }}
        />
      </AnimatePresence>

      <motion.div
        key={captions[current]}
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          padding: "18px",
          background:
            "rgba(0,0,0,.45)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
          border:
            "1px solid rgba(255,255,255,.1)",
          textAlign: "center",
        }}
      >
        {captions[current]}
      </motion.div>
    </div>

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
        delay: 0.8,
      }}
      style={{
        maxWidth: "750px",
        marginTop: "25px",
        padding: "25px",
        background:
          "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        borderRadius: "24px",
        border:
          "1px solid rgba(255,255,255,0.08)",
        textAlign: "center",
      }}
    >
      <p
        style={{
          lineHeight: 2,
          fontSize:
            "clamp(1rem,2.5vw,1.2rem)",
          color: "#f5e7c1",
        }}
      >
        It was just a metro ride.
        <br />
        <br />
        Nothing luxurious.
        <br />
        Nothing extraordinary.
        <br />
        No grand plans.
        <br />
        No fancy destination.
        <br />
        <br />
        Just you and me.
        🚇❤️
        <br />
        <br />
        Sometimes we talked the entire journey.
        <br />
        Sometimes we sat quietly.
        <br />
        Sometimes we laughed over absolutely nothing.
        <br />
        <br />
        And somehow...
        <br />
        those ordinary rides became memories
        I never wanted to forget.
        <br />
        <br />
        Thousands of people were travelling with us.
        <br />
        Yet the only person I noticed was you.
        ❤️
        <br />
        <br />
        The stations changed.
        <br />
        The routes changed.
        <br />
        The crowd changed.
        <br />
        <br />
        But my favorite part of every journey never did.
        <br />
        <br />
        It was sitting beside you.
        ❤️
        <br />
        <br />
        And if life is one long journey...
        <br />
        I know who I'd want next to me.
        <br />
        Always.
        ❤️
      </p>

      <motion.div
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        style={{
          marginTop: "20px",
          color: "#F7E7B4",
          fontSize: "0.95rem",
        }}
      >
        Metro Statistics 📊
        <br />
        Total Stations Remembered: 0
        <br />
        Total Times I Looked At You:
        Too Many To Count ❤️
      </motion.div>
    </motion.div>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
        marginTop: "25px",
        color: "#F7E7B4",
        textAlign: "center",
      }}
    >
      <span>🚇 Metro Ride</span>
      <span>→</span>
      <span>☺️ Your Smile</span>
      <span>→</span>
      <span>💬 Conversations</span>
      <span>→</span>
      <span>❤️ Favorite Memory</span>
    </div>

    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      onClick={onContinue}
      style={{
        marginTop: "30px",
        marginBottom: "30px",
        padding: "18px 40px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
        color: "#000",
        fontWeight: "600",
        background:
          "linear-gradient(135deg,#E6B7A9,#D4AF37)",
        boxShadow:
          "0 0 25px rgba(212,175,55,.35)",
      }}
    >
      🚇 Continue Our Journey
    </motion.button>
  </div>
</motion.div>


);
}

function TrainLights() {
return (
<>
{[...Array(3)].map((_, i) => (
<motion.div
key={i}
animate={{
x: ["-30%", "130%"],
}}
transition={{
duration: 5,
repeat: Infinity,
delay: i * 1.5,
ease: "linear",
}}
style={{
position: "absolute",
top: `${25 + i * 20}%`,
width: 300,
height: 2,
background:
"linear-gradient(90deg,transparent,#D4AF37,transparent)",
opacity: 0.4,
}}
/>
))}
</>
);
}
