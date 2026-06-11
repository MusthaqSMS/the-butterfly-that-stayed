import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const promises = [
{
title: "❤️ Promise #1",
text: "I promise to listen better."
},
{
title: "🫂 Promise #2",
text: "I promise to take care of myself because I know how much you care."
},
{
title: "🌙 Promise #3",
text: "I promise to reassure you even when you don't ask for it."
},
{
title: "✨ Promise #4",
text: "I promise to remind you that we're okay, even when your mind tries to convince you otherwise."
},
{
title: "😌 Promise #5",
text: "I promise to make you laugh, even when you're trying to stay serious."
},
{
title: "❤️ Promise #6",
text: "I promise to choose you on the easy days and the difficult ones."
},
{
title: "💪 Promise #7",
text: "I promise to keep putting effort into us."
},
{
title: "💍 Promise #8",
text: "I promise that no matter how many years pass, I will never stop choosing you."
}
];

export default function Chapter7({ onContinue }) {
const [current, setCurrent] = useState(0);
const [finished, setFinished] = useState(false);

const revealNext = () => {
if (current < promises.length - 1) {
setCurrent(current + 1);
} else {
setFinished(true);
}
};

return (
<div
style={{
minHeight: "100vh",
position: "relative",
overflow: "hidden",
background:
"linear-gradient(180deg,#010101,#090917,#010101)",
color: "white",
}}
> <Stars /> <Fireflies />


  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "20px",
    }}
  >
    <motion.h1
      initial={{
        opacity: 0,
        y: -40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      style={{
        color: "#F7E7B4",
        fontSize:
          "clamp(2rem,5vw,4rem)",
        marginBottom: "15px",
      }}
    >
      Under The Same Sky ❤️
    </motion.h1>

    <motion.p
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      style={{
        color: "#D4AF37",
        marginBottom: "40px",
      }}
    >
      There are a few promises I want to keep...
    </motion.p>

    {!finished ? (
      <>
        <div
          style={{
            width: "90%",
            maxWidth: "850px",
            minHeight: "260px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                y: -40,
              }}
              transition={{
                duration: 0.8,
              }}
              style={{
                width: "100%",
                background:
                  "rgba(255,255,255,.05)",
                backdropFilter:
                  "blur(15px)",
                border:
                  "1px solid rgba(255,255,255,.08)",
                borderRadius: "30px",
                padding: "40px",
              }}
            >
              <h2
                style={{
                  color: "#F7E7B4",
                  marginBottom: "20px",
                }}
              >
                {promises[current].title}
              </h2>

              <p
                style={{
                  fontSize:
                    "clamp(1.2rem,4vw,2rem)",
                  lineHeight: 1.8,
                }}
              >
                {promises[current].text}
              </p>

              {current === 4 && (
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  style={{
                    marginTop: "25px",
                    color: "#D4AF37",
                  }}
                >
                  😌 Fun Fact
                  <br />
                  You are officially
                  stuck with me.
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            marginTop: "25px",
            color: "#D4AF37",
          }}
        >
          Promise {current + 1} of {promises.length}
        </motion.div>

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={revealNext}
          style={{
            marginTop: "30px",
            padding: "18px 40px",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            fontWeight: "700",
            background:
              "linear-gradient(135deg,#E6B7A9,#D4AF37)",
          }}
        >
          ❤️ Reveal Next Promise
        </motion.button>
      </>
    ) : (
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        style={{
          maxWidth: "700px",
        }}
      >
        <div
          style={{
            background:
              "rgba(255,255,255,.05)",
            borderRadius: "25px",
            padding: "25px",
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
              marginBottom: "20px",
            }}
          >
            Promise System Status ❤️
          </h2>

          <p>✓ Active</p>
          <p>✓ Running</p>
          <p>✓ Lifetime Subscription Enabled</p>
          <p>✓ No Expiry Date</p>
        </div>

        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            color: "#D4AF37",
            marginBottom: "25px",
          }}
        >
          ❤️ Forever Mode Activated
        </motion.div>

        <p
          style={{
            lineHeight: 2,
            marginBottom: "30px",
          }}
        >
          There is one promise left...
          <br />
          <br />
          And this one needs
          your answer.
        </p>

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onContinue}
          style={{
            padding: "18px 40px",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            background:
              "linear-gradient(135deg,#E6B7A9,#D4AF37)",
            color: "#111",
            fontWeight: "700",
          }}
        >
          💍 One Final Promise
        </motion.button>
      </motion.div>
    )}
  </div>
</div>


);
}

function Stars() {
return (
<>
{[...Array(120)].map((_, i) => (
<motion.div
key={i}
animate={{
opacity: [0.2, 1, 0.2],
}}
transition={{
duration:
2 + Math.random() * 3,
repeat: Infinity,
}}
style={{
position: "absolute",
width: 2,
height: 2,
borderRadius: "50%",
background: "#fff",
left: `${Math.random() * 100}%`,
top: `${Math.random() * 100}%`,
}}
/>
))}
</>
);
}

function Fireflies() {
return (
<>
{[...Array(25)].map((_, i) => (
<motion.div
key={i}
animate={{
x: [-20, 20, -20],
y: [-20, 20, -20],
opacity: [0.2, 1, 0.2],
}}
transition={{
duration:
5 + Math.random() * 5,
repeat: Infinity,
}}
style={{
position: "absolute",
width: 6,
height: 6,
borderRadius: "50%",
background: "#D4AF37",
boxShadow:
"0 0 15px #D4AF37",
left: `${Math.random() * 100}%`,
top: `${Math.random() * 100}%`,
}}
/>
))}
</>
);
}
