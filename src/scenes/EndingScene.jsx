import { motion } from "framer-motion";

export default function EndingScene() {
  const proposalDate = new Date().toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        minHeight: "100vh",
        position: "relative",
        overflowY: "auto",
        background:
          "linear-gradient(180deg,#080808,#12040a,#080808)",
        color: "white",
      }}
    >
      <GoldenParticles />
      <Butterflies />

      <motion.img
        src="/images/proposal/traditional-photo.png"
        alt="Forever"
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.15,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 5,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "50px 20px",
        }}
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.6,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 2,
          }}
          style={{
            fontSize: "7rem",
            color: "#D4AF37",
            textShadow:
              "0 0 30px rgba(212,175,55,.6)",
          }}
        >
          ∞
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1,
          }}
          style={{
            marginTop: 10,
            color: "#F7E7B4",
            fontSize: "clamp(2rem,6vw,5rem)",
            textShadow:
              "0 0 20px rgba(212,175,55,.4)",
          }}
        >
          The Beginning Of Forever
        </motion.h1>

        <motion.h2
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 2,
          }}
          style={{
            marginTop: 20,
            fontSize: "clamp(1.5rem,4vw,2.5rem)",
          }}
        >
          Sulaiman ❤️ Dhatchika
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 2.5,
          }}
          style={{
            color: "#D4AF37",
            marginTop: 10,
          }}
        >
          {proposalDate}
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 3,
          }}
          style={{
            marginTop: 50,
            maxWidth: "850px",
            padding: "30px",
            borderRadius: "30px",
            background:
              "rgba(255,255,255,.06)",
            backdropFilter: "blur(12px)",
            border:
              "1px solid rgba(255,255,255,.08)",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
              marginBottom: 25,
            }}
          >
            One Last Thing... ❤️
          </h2>

          <p
            style={{
              lineHeight: 2,
              fontSize: "1.1rem",
            }}
          >
            Thank you for choosing us.
            <br />
            <br />
            Thank you for believing in us.
            <br />
            <br />
            Thank you for becoming
            my favorite chapter.
            <br />
            <br />
            From our first conversation...
            <br />
            to forever.
            <br />
            <br />
            This website ends here.
            <br />
            My love for you doesn't.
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
            delay: 4,
          }}
          style={{
            marginTop: 30,
            maxWidth: "700px",
            width: "100%",
            padding: "25px",
            borderRadius: "25px",
            background:
              "rgba(255,255,255,.06)",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
              marginBottom: 20,
            }}
          >
            Final System Report 💻❤️
          </h2>

          <p
            style={{
              lineHeight: 2,
            }}
          >
            Overthinking: Disabled ❌
            <br />
            Being Loved: Enabled ❤️
            <br />
            Future Husband: Connected ✓
            <br />
            Future Wife: Connected ✓
            <br />
            Connection Status: Forever ♾️
          </p>
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            marginTop: 40,
            fontSize: "2.5rem",
          }}
        >
          ❤️
        </motion.div>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 0.8,
          }}
          transition={{
            delay: 5,
          }}
          style={{
            marginTop: 40,
            marginBottom: 30,
            color: "#F7E7B4",
            fontSize: ".95rem",
          }}
        >
          The Butterfly That Stayed
          <br />
          and became my forever. 🦋❤️
        </motion.p>
      </div>
    </motion.div>
  );
}

function GoldenParticles() {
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
            duration: 4 + Math.random() * 5,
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

function Butterflies() {
  return (
    <>
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -50, -100],
            x: [-20, 20, -20],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            delay: i,
          }}
          style={{
            position: "absolute",
            bottom: "10%",
            left: `${10 + i * 8}%`,
            fontSize: "24px",
          }}
        >
          🦋
        </motion.div>
      ))}
    </>
  );
}