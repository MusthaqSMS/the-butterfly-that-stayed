import GoldenParticles from "../components/particles/GoldenParticles";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const memories = [
{
image: "/images/chapter5/memory1.jpg",
title: "Memory #1 ❤️",
caption: "A smile that could fix even my worst day.",
note:
"I don't think you realize how many times your smile made everything better."
},
{
image: "/images/chapter5/memory2.jpg",
title: "Memory #2 ❤️",
caption:
"One of those days I wished time would slow down.",
note:
"Some moments deserve more time. This was definitely one of them."
},
{
image: "/images/chapter5/memory3.jpg",
title: "Memory #3 ❤️",
caption:
"The place doesn't matter when I'm with you.",
note:
"The location became a memory because you were there."
},
{
image: "/images/chapter5/memory4.png",
title: "Memory #4 ❤️",
caption:
"One photo. A thousand feelings.",
note:
"Every time I see this picture, I remember exactly how I felt."
},
{
image: "/images/chapter5/memory5.jpg",
title: "Memory #5 ❤️",
caption:
"My favorite view has always been you.",
note:
"No sunset, no skyline, no beautiful place ever had a chance."
}
];

export default function Chapter5({ onContinue }) {
const [selected, setSelected] = useState(null);
const [opened, setOpened] = useState([]);

const openMemory = (memory, index) => {
setSelected(memory);


if (!opened.includes(index)) {
  setOpened([...opened, index]);
}


};

return (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
style={{
minHeight: "100vh",
background:
"linear-gradient(180deg,#080808,#2a0712,#080808)",
color: "white",
position: "relative",
overflow: "hidden",
}}
> <GoldenParticles />


  <div
    style={{
      paddingTop: "60px",
      textAlign: "center",
      paddingLeft: "20px",
      paddingRight: "20px",
    }}
  >
    <h1
      style={{
        fontSize:
          "clamp(2rem,5vw,4rem)",
        color: "#F7E7B4",
      }}
    >
      My Favorite Memories With You ❤️
    </h1>

    <p
      style={{
        opacity: 0.8,
        marginTop: "10px",
      }}
    >
      A few moments I never want to forget.
    </p>

    <div
      style={{
        marginTop: "15px",
        color: "#D4AF37",
      }}
    >
      📸 5 memories • ∞ reasons to love you
    </div>
  </div>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "25px",
      padding: "40px 20px",
    }}
  >
    {memories.map((memory, index) => (
      <motion.div
        key={index}
        whileHover={{
          scale: 1.05,
          rotate: 0,
        }}
        initial={{
          rotate:
            index % 2 === 0
              ? -5
              : 5,
        }}
        onClick={() =>
          openMemory(memory, index)
        }
        style={{
          width: "250px",
          cursor: "pointer",
          background:
            "rgba(255,255,255,.08)",
          backdropFilter:
            "blur(10px)",
          borderRadius: "20px",
          padding: "15px",
          border:
            "1px solid rgba(255,255,255,.1)",
          boxShadow:
            "0 0 40px rgba(212,175,55,.15)",
        }}
      >
        <img
          src={memory.image}
          alt=""
          style={{
            width: "100%",
            height: "250px",
            objectFit: "cover",
            borderRadius: "15px",
          }}
        />

        <div
          style={{
            marginTop: "12px",
            textAlign: "center",
            color: "#F7E7B4",
          }}
        >
          ❤️ Tap To Reveal
        </div>
      </motion.div>
    ))}
  </div>

  {opened.length === memories.length && (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      style={{
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          color: "#D4AF37",
          fontSize: "1rem",
        }}
      >
        🔓 Hidden Memory Unlocked
      </div>

      <div
        style={{
          marginTop: "7px",
          color: "#F7E7B4",
        }}
      >
        Favorite Memory ❤️
        <br />
        The fact that you stayed.
      </div>
    </motion.div>
  )}

  <motion.div
    animate={{
      opacity: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
    }}
    style={{
      textAlign: "center",
      color: "#F7E7B4",
      marginBottom: "20px",
    }}
  >
    Fun Fact ❤️
    <br />
    I came here to show you memories.
    <br />
    Somehow I ended up falling in love
    with all of them again.
  </motion.div>

  <div
    style={{
      textAlign: "center",
      paddingBottom: "50px",
    }}
  >
    <button
      onClick={onContinue}
      style={{
        padding: "18px 40px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
        background:
          "linear-gradient(135deg,#E6B7A9,#D4AF37)",
        color: "#000",
        fontWeight: "600",
      }}
    >
      ❤️ Continue Our Story
    </button>
  </div>

  <AnimatePresence>
    {selected && (
      <MemoryModal
        memory={selected}
        onClose={() =>
          setSelected(null)
        }
      />
    )}
  </AnimatePresence>
</motion.div>


);
}

function MemoryModal({
memory,
onClose,
}) {
return (
<motion.div
initial={{
opacity: 0,
}}
animate={{
opacity: 1,
}}
exit={{
opacity: 0,
}}
onClick={onClose}
style={{
position: "fixed",
inset: 0,
background:
"rgba(0,0,0,.85)",
display: "flex",
justifyContent: "center",
alignItems: "center",
zIndex: 999,
padding: "20px",
}}
>
<motion.div
initial={{
scale: 0.8,
}}
animate={{
scale: 1,
}}
onClick={(e) =>
e.stopPropagation()
}
style={{
maxWidth: "700px",
width: "100%",
background:
"rgba(255,255,255,.08)",
backdropFilter:
"blur(15px)",
borderRadius: "25px",
padding: "20px",
}}
>
<img
src={memory.image}
alt=""
style={{
width: "100%",
borderRadius: "20px",
}}
/>


    <h2
      style={{
        marginTop: "20px",
        color: "#F7E7B4",
        textAlign: "center",
        lineHeight: 1.6,
      }}
    >
      {memory.caption}
    </h2>

    <div
      style={{
        marginTop: "20px",
        padding: "18px",
        borderRadius: "15px",
        background:
          "rgba(255,255,255,.05)",
        textAlign: "center",
        lineHeight: 1.8,
      }}
    >
      💌 A Note From Me
      <br />
      <br />
      {memory.note}
    </div>
  </motion.div>
</motion.div>


);
}
