import { motion } from "framer-motion";

export default function Chapter3({ onContinue }) {
return (
<div
style={{
minHeight: "100vh",
position: "relative",
overflow: "hidden",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "20px",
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
objectFit: "cover",
}}
> <source
       src="/videos/coffee.mp4"
       type="video/mp4"
     /> </video>


  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.8))",
    }}
  />

  <div
    style={{
      position: "relative",
      zIndex: 2,
      width: "90vw",
      maxWidth: "850px",
      padding: "30px",
      borderRadius: "24px",
      background:
        "rgba(255,255,255,0.08)",
      backdropFilter: "blur(12px)",
      border:
        "1px solid rgba(255,255,255,0.1)",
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
      transition={{
        duration: 1.2,
      }}
      style={{
        color: "#F7E7B4",
        fontSize:
          "clamp(2rem,5vw,4rem)",
        textShadow:
          "0 0 20px rgba(212,175,55,0.5)",
      }}
    >
      The Coffee We Never Planned ☕
    </motion.h1>

    <motion.div
      initial={{
        opacity: 0,
        scale: 0.85,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        delay: 0.5,
        duration: 1,
      }}
      style={{
        width: "220px",
        margin: "30px auto",
        background: "#fff",
        padding: "10px 10px 35px",
        borderRadius: "10px",
        boxShadow:
          "0 15px 40px rgba(0,0,0,0.4)",
        transform: "rotate(-2deg)",
      }}
    >
      <img
        src="/images/chapter3/coffee-date.jpg"
        alt="Coffee Memory"
        style={{
          width: "100%",
          borderRadius: "5px",
          display: "block",
        }}
      />

      <p
        style={{
          color: "#333",
          marginTop: "12px",
          fontSize: "0.9rem",
          fontStyle: "italic",
        }}
      >
        Backup Plan ☕
        <br />
        Unexpectedly Perfect ❤️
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
        delay: 0.8,
        duration: 1.2,
      }}
      style={{
        color: "#f5e7c1",
        lineHeight: 2,
        fontSize:
          "clamp(1rem,2.5vw,1.15rem)",
      }}
    >
      <p>
        I had planned something special.
        <br />
        <br />
        A Bar & Lounge.
        <br />
        A nice evening.
        <br />
        Everything was supposed
        to go perfectly.
        ❤️
        <br />
        <br />
        Then we arrived.
        <br />
        <br />
        And the place was closed.
        😐
        <br />
        <br />
        For about five minutes,
        I genuinely thought
        I had ruined the entire date.
        <br />
        <br />
        Meanwhile...
        <br />
        you were completely fine.
        😌
        <br />
        <br />
        So we ended up doing
        something simple instead.
        <br />
        <br />
        We sat down with a coffee.
        <br />
        We talked.
        <br />
        We laughed.
        <br />
        We enjoyed the moment.
        <br />
        <br />
        And somehow,
        the backup plan became
        the better memory.
        ❤️
        <br />
        <br />
        Funny how life works.
        <br />
        <br />
        The place wasn't important.
        <br />
        The plan wasn't important.
        <br />
        The coffee wasn't even
        the important part.
        <br />
        <br />
        You were.
        ❤️
        <br />
        <br />
        Looking back now,
        I think that day taught me
        something beautiful.
        <br />
        <br />
        The best moments with you
        were never about where we went.
        <br />
        <br />
        They were about
        who I was with.
        ❤️
      </p>
    </motion.div>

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
      Fun Fact:
      <br />
      I thought the date was ruined.
      <br />
      You probably thought,
      "Coffee is fine."
      😌❤️
    </motion.div>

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
        padding: "18px 40px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        color: "#111",
        background:
          "linear-gradient(135deg,#E6B7A9,#D4AF37)",
        boxShadow:
          "0 0 25px rgba(212,175,55,0.35)",
      }}
    >
      ☕ Next Memory
    </motion.button>
  </div>

  <CoffeeSteam />
</div>


);
}

function CoffeeSteam() {
return (
<>
{[...Array(8)].map((_, i) => (
<motion.div
key={i}
animate={{
opacity: [0, 0.4, 0],
y: -220,
x: [0, 25, -25],
}}
transition={{
duration: 5,
repeat: Infinity,
delay: i * 0.5,
}}
style={{
position: "absolute",
bottom: 80,
left: "20%",
width: 15,
height: 120,
borderRadius: "999px",
background:
"rgba(255,255,255,0.15)",
filter: "blur(10px)",
}}
/>
))}
</>
);
}
