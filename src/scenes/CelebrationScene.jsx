import Confetti from "react-confetti";
import { motion } from "framer-motion";

export default function CelebrationScene({ onFinish }) {
  const today = new Date().toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#080808,#3b0d18,#080808)",
        position: "relative",
        overflowY: "auto",
        color: "white",
      }}
    >
      <Confetti
        recycle={true}
        numberOfPieces={250}
      />

      <FloatingHearts />
      <Butterflies />
      <RosePetals />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "40px 20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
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
            fontSize:
              "clamp(2.5rem,6vw,5rem)",
            color: "#F7E7B4",
          }}
        >
          ❤️ She Said Yes ❤️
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
            color: "#D4AF37",
            fontSize: "1.2rem",
          }}
        >
          {today}
        </motion.p>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.5,
          }}
          style={{
            marginTop: 10,
            fontSize: "1.1rem",
          }}
        >
          The Beginning Of Forever ❤️
        </motion.p>

        <motion.img
          src="/images/proposal/traditional-photo.png"
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 2,
          }}
          style={{
            width: "90%",
            maxWidth: "350px",
            borderRadius: "30px",
            marginTop: "40px",
            boxShadow:
              "0 0 50px rgba(212,175,55,.4)",
          }}
        />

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
            marginTop: "40px",
            maxWidth: "850px",
            padding: "30px",
            borderRadius: "30px",
            background:
              "rgba(255,255,255,.08)",
            backdropFilter: "blur(15px)",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
              marginBottom: "20px",
            }}
          >
            To My Beautiful Pondati ❤️
          </h2>

          <p
            style={{
              lineHeight: 2,
              fontSize: "1.1rem",
            }}
          >
            Thank you for saying yes.
            <br />
            <br />
            Thank you for loving me.
            <br />
            Thank you for choosing me.
            <br />
            Thank you for believing in us.
            <br />
            <br />
            This website was made from code.
            <br />
            But every chapter was made
            from love.
            <br />
            <br />
            I cannot promise a perfect
            life.
            <br />
            But I promise you'll never
            walk through it alone.
            <br />
            <br />
            Forever Yours,
            <br />
            Sulaiman ❤️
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
            marginTop: "30px",
            width: "100%",
            maxWidth: "700px",
            background:
              "rgba(255,255,255,.08)",
            padding: "25px",
            borderRadius: "25px",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
            }}
          >
            Relationship Status Updated
          </h2>

          <p
            style={{
              marginTop: "20px",
              lineHeight: 2,
            }}
          >
            Girlfriend ❌
            <br />
            <br />
            Fiancée ❤️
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
            delay: 5,
          }}
          style={{
            marginTop: "30px",
            width: "100%",
            maxWidth: "700px",
            background:
              "rgba(255,255,255,.08)",
            padding: "25px",
            borderRadius: "25px",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
            }}
          >
            Achievements Unlocked 🏆
          </h2>

          <p
            style={{
              marginTop: "20px",
              lineHeight: 2,
            }}
          >
            ✓ Stole My Heart
            <br />
            ✓ Became My Safe Place
            <br />
            ✓ Became My Favorite Person
            <br />
            ✓ Future Wife ❤️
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
            marginTop: "30px",
            width: "100%",
            maxWidth: "700px",
            background:
              "rgba(255,255,255,.08)",
            padding: "25px",
            borderRadius: "25px",
          }}
        >
          <h2
            style={{
              color: "#F7E7B4",
            }}
          >
            Important Notice 📢
          </h2>

          <p
            style={{
              marginTop: "20px",
              lineHeight: 2,
            }}
          >
            Overthinking: Disabled ❌
            <br />
            Being Loved: Enabled ❤️
            <br />
            Lifetime Validity: ∞
          </p>
        </motion.div>

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onFinish}
          style={{
            marginTop: "40px",
            marginBottom: "40px",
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
          ❤️ Our Story Continues
        </motion.button>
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
            y: ["100vh", "-10vh"],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration:
              10 + Math.random() * 5,
            repeat: Infinity,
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

function Butterflies() {
  return (
    <>
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            x: [-20, 20, -20],
            y: [-20, 20, -20],
          }}
          transition={{
            duration:
              6 + Math.random() * 3,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: "24px",
          }}
        >
          🦋
        </motion.div>
      ))}
    </>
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
              8 + Math.random() * 4,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            fontSize: "24px",
          }}
        >
          🌹
        </motion.div>
      ))}
    </>
  );
}