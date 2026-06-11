import { useState } from "react";
import { motion } from "framer-motion";

export default function Chapter8({ onProposal }) {
  const [placed, setPlaced] = useState(false);

  const handleDrop = () => {
    setPlaced(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#080808,#1a0710,#080808)",
        position: "relative",
        overflow: "hidden",
        color: "white",
      }}
    >
      <RosePetals />
      <GoldenSparkles />

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {!placed ? (
          <>
            <motion.h1
              initial={{
                opacity: 0,
                y: -30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              style={{
                color: "#F7E7B4",
                fontSize:
                  "clamp(2rem,5vw,4rem)",
              }}
            >
              One Last Thing... ❤️
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1,
              }}
              style={{
                marginTop: "25px",
                lineHeight: 2,
                maxWidth: "700px",
                color: "#f5e7c1",
              }}
            >
              Throughout this journey...
              <br />
              you saw our memories.
              <br />
              you read my letter.
              <br />
              you heard my promises.
              <br />
              <br />
              Now there is one final thing
              I want to give you.
            </motion.p>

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
                color: "#D4AF37",
              }}
            >
              Drag the ring into my heart 💍❤️
            </motion.p>

            <div
              style={{
                marginTop: "60px",
                display: "flex",
                alignItems: "center",
                gap: "60px",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <motion.div
                drag
                dragMomentum={false}
                whileDrag={{
                  scale: 1.2,
                }}
                onDragEnd={handleDrop}
                style={{
                  width: "110px",
                  height: "110px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle,#FFD700,#D4AF37)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "3rem",
                  cursor: "grab",
                  boxShadow:
                    "0 0 40px rgba(212,175,55,.8)",
                }}
              >
                💍
              </motion.div>

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                style={{
                  fontSize: "7rem",
                  filter:
                    "drop-shadow(0 0 20px rgba(255,80,120,.8))",
                }}
              >
                ❤️
              </motion.div>
            </div>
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
              maxWidth: "800px",
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              style={{
                fontSize: "8rem",
              }}
            >
              ❤️
            </motion.div>

            <h1
              style={{
                color: "#F7E7B4",
                marginTop: "20px",
              }}
            >
              Ring Accepted ❤️
            </h1>

            <div
              style={{
                marginTop: "30px",
                background:
                  "rgba(255,255,255,.05)",
                borderRadius: "20px",
                padding: "25px",
                lineHeight: 2,
              }}
            >
              <p>✓ Heart Captured</p>
              <p>✓ Smile Detected</p>
              <p>✓ Love Increasing</p>
              <p>✓ Forever Activated</p>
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
              Forever Loaded Successfully ❤️
            </motion.div>

            <p
              style={{
                marginTop: "30px",
                lineHeight: 2,
                fontSize: "1.15rem",
              }}
            >
              You have reached
              the final chapter.
              <br />
              <br />
              The chapter I hope
              never ends.
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={onProposal}
              style={{
                marginTop: "35px",
                padding: "18px 40px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontWeight: "700",
                color: "#111",
                background:
                  "linear-gradient(135deg,#E6B7A9,#D4AF37)",
                boxShadow:
                  "0 0 25px rgba(212,175,55,.35)",
              }}
            >
              💍 Open My Heart
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function RosePetals() {
  return (
    <>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: ["-10vh", "110vh"],
            rotate: [0, 360],
          }}
          transition={{
            duration:
              8 + Math.random() * 5,
            repeat: Infinity,
            delay:
              Math.random() * 5,
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: "-10%",
            fontSize: "24px",
          }}
        >
          🌹
        </motion.div>
      ))}
    </>
  );
}

function GoldenSparkles() {
  return (
    <>
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration:
              2 + Math.random() * 3,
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