import { useState } from "react";
import { motion } from "framer-motion";
import Butterflies from "../components/particles/Butterflies";
import GoldenParticles from "../components/particles/GoldenParticles";
import ContinueButton from "../components/common/ContinueButton";

export default function Chapter2({ onContinue }) {
const [foundButterfly, setFoundButterfly] =
useState(false);

return (
<div
style={{
minHeight: "100vh",
overflow: "hidden",
position: "relative",
background:
"linear-gradient(to bottom,#080808,#2b0f18,#5A1022)",
color: "white",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "20px",
}}
> <GoldenParticles /> <Butterflies />


  <motion.div
    animate={{
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
    }}
    style={{
      position: "absolute",
      width: 450,
      height: 450,
      borderRadius: "50%",
      background:
        "rgba(212,175,55,0.08)",
      filter: "blur(100px)",
    }}
  />

  <div
    style={{
      zIndex: 2,
      textAlign: "center",
      width: "100%",
      maxWidth: "800px",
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
      transition={{
        duration: 1.5,
      }}
      style={{
        color: "#F7E7B4",
        fontSize: "clamp(2rem,5vw,4rem)",
        textShadow:
          "0 0 20px rgba(212,175,55,0.7)",
      }}
    >
      The Butterfly That Stayed 🦋
    </motion.h1>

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
        duration: 1.5,
      }}
      style={{
        marginTop: "30px",
        padding: "25px",
        width: "90vw",
        maxWidth: "700px",
        marginLeft: "auto",
        marginRight: "auto",
        background:
          "rgba(255,255,255,0.05)",
        border:
          "1px solid rgba(255,255,255,0.08)",
        borderRadius: "24px",
        backdropFilter: "blur(12px)",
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
        People come and go.
        <br />
        <br />
        Some stay for a moment.
        <br />
        Some become memories.
        <br />
        <br />
        And then there are the rare ones.
        <br />
        The ones who slowly become
        part of your everyday life.
        <br />
        <br />
        Without realizing it,
        I started looking forward
        to your messages.
        <br />
        Your calls.
        <br />
        Your smile.
        <br />
        Your presence.
        <br />
        <br />
        Somewhere along the way...
        <br />
        you stopped being a chapter
        in my story.
        <br />
        <br />
        You became the reason
        I wanted to keep writing it.
        ❤️
        <br />
        <br />
        And if you ever wonder
        whether you matter to me...
        <br />
        you do.
        <br />
        More than you know.
        ❤️
      </p>
    </motion.div>

    {!foundButterfly && (
      <>
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            marginTop: "30px",
            color: "#F7E7B4",
          }}
        >
          Can you find the butterfly that stayed?
        </motion.p>

        <motion.div
          animate={{
            x: [-50, 50, -50],
            y: [-10, 10, -10],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          onClick={() =>
            setFoundButterfly(true)
          }
          style={{
            fontSize: "3rem",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          🦋
        </motion.div>
      </>
    )}

    {foundButterfly && (
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        style={{
          marginTop: "30px",
        }}
      >
        <h2
          style={{
            color: "#F7E7B4",
          }}
        >
          Found Me ❤️
        </h2>

        <p
          style={{
            marginTop: "15px",
            color: "#f5e7c1",
            lineHeight: 1.8,
          }}
        >
          Fun Fact:
          <br />
          I was supposed to be cool.
          <br />
          <br />
          Then I met you.
          <br />
          <br />
          That plan failed immediately.
          😌❤️
        </p>

        <div
          style={{
            marginTop: "25px",
          }}
        >
          <ContinueButton
            text="🦋 Next Memory"
            onClick={onContinue}
          />
        </div>
      </motion.div>
    )}
  </div>
</div>


);
}
