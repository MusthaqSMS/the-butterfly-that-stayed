import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cards = [
{
title: "Things I Never Want You To Doubt ❤️",
content:
"You never have to worry about losing me."
},
{
title: "Things I Never Want You To Doubt ❤️",
content:
"You never have to worry about being too much."
},
{
title: "Things I Never Want You To Doubt ❤️",
content:
"You never have to worry about being imperfect."
},
{
title: "Things I Never Want You To Doubt ❤️",
content:
"You never have to worry about telling me how you feel."
},
{
title: "The Most Important One ❤️",
content:
"You will always be enough for me."
}
];

export default function Chapter6_5({
onContinue,
}) {
const [current, setCurrent] =
useState(0);

const [showEffort, setShowEffort] =
useState(false);

const nextCard = () => {
if (current < cards.length - 1) {
setCurrent(current + 1);
} else {
setShowEffort(true);
}
};

return (
<div
style={{
minHeight: "100vh",
background:
"linear-gradient(180deg,#080808,#12060b,#080808)",
color: "white",
overflow: "hidden",
position: "relative",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "20px",
}}
> <GoldenParticles />


  <div
    style={{
      width: "100%",
      maxWidth: "850px",
      textAlign: "center",
      zIndex: 2,
    }}
  >
    {!showEffort ? (
      <>
        <motion.h1
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          style={{
            color: "#F7E7B4",
            fontSize:
              "clamp(2rem,5vw,4rem)",
            marginBottom: "30px",
          }}
        >
          Things I Never Want You To Doubt ❤️
        </motion.h1>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
            }}
            transition={{
              duration: 0.6,
            }}
            style={{
              background:
                "rgba(255,255,255,.08)",
              backdropFilter:
                "blur(15px)",
              padding: "40px",
              borderRadius: "30px",
              border:
                "1px solid rgba(255,255,255,.1)",
            }}
          >
            <h2
              style={{
                color: "#F7E7B4",
                marginBottom: "25px",
              }}
            >
              {cards[current].title}
            </h2>

            <p
              style={{
                fontSize:
                  "clamp(1.3rem,4vw,2rem)",
                lineHeight: 1.8,
              }}
            >
              {cards[current].content}
            </p>

            <button
              onClick={nextCard}
              style={{
                marginTop: "30px",
                padding:
                  "15px 35px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                background:
                  "linear-gradient(135deg,#E6B7A9,#D4AF37)",
                fontWeight: "600",
              }}
            >
              ❤️ Reveal Next
            </button>
          </motion.div>
        </AnimatePresence>
      </>
    ) : (
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
      >
        <h1
          style={{
            color: "#F7E7B4",
            fontSize:
              "clamp(2rem,5vw,4rem)",
            marginBottom: "30px",
          }}
        >
          A Few Things Happened While Building This Website... ❤️
        </h1>

        <div
          style={{
            fontSize: "1.2rem",
            lineHeight: 2.5,
          }}
        >
          <p>📸 Collected Photos ✓</p>
          <p>☕ Replayed Coffee Memories ✓</p>
          <p>🚇 Remembered Metro Rides ✓</p>
          <p>💌 Re-read Old Conversations ✓</p>
          <p>❤️ Missed You A Little More Than Expected ✓</p>
        </div>

        <motion.h2
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            color: "#D4AF37",
            marginTop: "35px",
          }}
        >
          Effort Used: 100%
          <br />
          Love Used: ∞
          <br />
          Sleep Lost: Also 100%
          😌❤️
        </motion.h2>

        <p
          style={{
            marginTop: "30px",
            fontSize: "1.15rem",
            lineHeight: 2,
            maxWidth: "700px",
            marginInline: "auto",
          }}
        >
          This website took days to build.
          <br />
          <br />
          Choosing the photos took hours.
          <br />
          Writing the memories took even longer.
          <br />
          <br />
          Because every chapter reminded me
          how lucky I am to have you.
          ❤️
          <br />
          <br />
          And if you're wondering whether
          all this effort was worth it...
          <br />
          <br />
          It was.
          <br />
          Every second.
          <br />
          <br />
          Because it was for you.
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
            marginTop: "25px",
            color: "#F7E7B4",
          }}
        >
          Developer Note 🦋
          <br />
          This website may contain
          excessive amounts of love.
          ❤️
        </motion.div>

        <button
          onClick={onContinue}
          style={{
            marginTop: "40px",
            padding: "18px 40px",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            background:
              "linear-gradient(135deg,#E6B7A9,#D4AF37)",
            fontWeight: "700",
          }}
        >
          🌙 Continue To My Promises
        </button>
      </motion.div>
    )}
  </div>
</div>


);
}

function GoldenParticles() {
return (
<>
{[...Array(30)].map((_, i) => (
<motion.div
key={i}
animate={{
y: [-20, 20, -20],
opacity: [0.2, 1, 0.2],
}}
transition={{
duration:
4 + Math.random() * 4,
repeat: Infinity,
}}
style={{
position: "absolute",
left: `${Math.random() * 100}%`,
top: `${Math.random() * 100}%`,
width: 4,
height: 4,
borderRadius: "50%",
background: "#D4AF37",
}}
/>
))}
</>
);
}
