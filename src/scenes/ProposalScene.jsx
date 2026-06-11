import { motion } from "framer-motion";

export default function ProposalScene({ onYes }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source
          src="/videos/proposal.mp4"
          type="video/mp4"
        />
      </video>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.85))",
        }}
      />

      <FloatingHearts />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "90%",
          maxWidth: "900px",
          textAlign: "center",
          color: "white",
          padding: "20px",
        }}
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.2,
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              fontSize: "5rem",
              marginBottom: "20px",
            }}
          >
            💍
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
            }}
            style={{
              color: "#F7E7B4",
              fontSize:
                "clamp(2rem,6vw,5rem)",
              marginBottom: "20px",
            }}
          >
            Dhatchika...
          </motion.h1>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.2,
            }}
          >
            <h2
              style={{
                color: "#D4AF37",
                marginBottom: "15px",
              }}
            >
              Loading My Future...
            </h2>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 2.5,
            }}
          >
            <h2
              style={{
                color: "#F7E7B4",
                marginBottom: "30px",
              }}
            >
              Future Found ❤️
            </h2>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 3,
              duration: 1,
            }}
          >
            <p
              style={{
                fontSize:
                  "clamp(1rem,3vw,1.35rem)",
                lineHeight: 2,
                maxWidth: "750px",
                margin: "0 auto",
              }}
            >
              From the very first conversation...
              <br />
              <br />
              To every coffee date.
              <br />
              Every metro ride.
              <br />
              Every smile.
              <br />
              Every memory.
              <br />
              <br />
              You slowly became my favorite
              part of life.
              ❤️
              <br />
              <br />
              You became the person I want
              to tell everything to.
              <br />
              The person I look for first.
              <br />
              The person I miss the most.
              <br />
              The person who feels like home.
              <br />
              <br />
              You have seen my memories.
              <br />
              You have read my letters.
              <br />
              You have heard my promises.
              <br />
              <br />
              And now...
              <br />
              there is only one thing left
              to say.
              ❤️
              <br />
              <br />
              If life gave me a thousand
              choices...
              <br />
              I would still choose you.
              <br />
              Again.
              <br />
              And again.
              <br />
              Every single time.
              ❤️
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 6,
            }}
            style={{
              marginTop: "40px",
            }}
          >
            <h2
              style={{
                color: "#F7E7B4",
                fontSize:
                  "clamp(2rem,5vw,3.5rem)",
                lineHeight: 1.5,
              }}
            >
              Will You Marry Me?
              <br />
              💍❤️
            </h2>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 7,
            }}
            style={{
              marginTop: "50px",
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={onYes}
              style={{
                padding: "18px 40px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontWeight: "700",
                background:
                  "linear-gradient(135deg,#E6B7A9,#D4AF37)",
                color: "#111",
              }}
            >
              ❤️ Yes, Of Course
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={onYes}
              style={{
                padding: "18px 40px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontWeight: "700",
                background:
                  "linear-gradient(135deg,#F7E7B4,#D4AF37)",
                color: "#111",
              }}
            >
              💍 I've Been Waiting For This
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FloatingHearts() {
  return (
    <>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: ["110vh", "-10vh"],
            opacity: [0, 1, 0],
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
            fontSize: "24px",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </>
  );
}