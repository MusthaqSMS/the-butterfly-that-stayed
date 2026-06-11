import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Chapter6({ onContinue }) {
const fullLetter = `Dear Pondati,

Before anything else...

thank you.

Thank you for every conversation.

Thank you for every smile.

Thank you for every memory we've created together.

❤️

I know I haven't always been perfect.

There were times I hurt you.

Times I didn't listen the way I should have.

Times I made things harder than they needed to be.

For those moments, I am truly sorry.

Especially when you worried about me more than I worried about myself.

You always cared.

Even when I didn't fully understand it.

And looking back now...

I realize how lucky I am to be loved the way you love me.

❤️

You have become such an important part of my life that sometimes it's difficult to explain.

You are the person I want to tell everything to.

The person I look for in every happy moment.

The person I miss when the day feels too quiet.

The person who somehow makes ordinary moments feel special.

❤️

When I think about us...

I don't just remember the big moments.

I remember the little ones.

The coffee date that wasn't supposed to happen.

The metro rides.

The random conversations.

The laughter.

The silly moments.

The moments that seemed ordinary at the time.

But became unforgettable later.

❤️

And there is something I need you to know.

If you ever wonder whether you matter to me...

you do.

More than you know.

More than I probably say.

More than words can explain.

❤️

I know you overthink sometimes.

I know your mind creates questions that nobody else can hear.

So if there is one thing I hope you never question...

it's how much you mean to me.

Because that answer will always be the same.

You mean everything.

❤️

Out of all the people in this world...

my favorite person has always been you.

And if life gave me the chance to choose again...

I would still choose you.

Without hesitation.

Without doubt.

Every single time.

Forever yours,

Sulaiman ❤️`;

const [displayText, setDisplayText] = useState("");

useEffect(() => {
let index = 0;


const interval = setInterval(() => {
  if (index < fullLetter.length) {
    setDisplayText(
      fullLetter.slice(0, index + 1)
    );
    index++;
  } else {
    clearInterval(interval);
  }
}, 18);

return () => clearInterval(interval);


}, []);

const finished =
displayText.length === fullLetter.length;

return (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
style={{
minHeight: "100vh",
background:
"linear-gradient(180deg,#080808,#140a08,#080808)",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "40px 20px",
position: "relative",
overflow: "hidden",
}}
> <FloatingDust />


  <motion.div
    initial={{
      opacity: 0,
      scale: 0.95,
      y: 30,
    }}
    animate={{
      opacity: 1,
      scale: 1,
      y: 0,
    }}
    transition={{
      duration: 1,
    }}
    style={{
      width: "100%",
      maxWidth: "900px",
      background:
        "linear-gradient(180deg,#fff7df,#f4e4b7,#edd7a0)",
      borderRadius: "30px",
      padding: "24px",
      color: "#3b2415",
      boxShadow:
        "0 0 80px rgba(212,175,55,.25)",
      position: "relative",
      zIndex: 2,
    }}
  >
    <h1
      style={{
        textAlign: "center",
        marginBottom: "30px",
        fontSize:
          "clamp(2rem,5vw,3rem)",
        color: "#6b3c1d",
      }}
    >
      To My Beautiful Pondati ❤️
    </h1>

    <div
      style={{
        fontFamily: "Georgia, serif",
        fontSize:
          "clamp(0.95rem,3vw,1.15rem)",
        lineHeight: 2,
        whiteSpace: "pre-line",
        minHeight: "300px",
        maxHeight: "50vh",
        overflowY: "auto",
        paddingRight: "8px",
      }}
    >
      {displayText}

      {!finished && (
        <span
          style={{
            animation:
              "blink 1s infinite",
          }}
        >
          |
        </span>
      )}
    </div>

    {finished && (
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
      >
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
            marginTop: "20px",
            color: "#6b3c1d",
            lineHeight: 1.8,
            fontSize: "0.95rem",
          }}
        >
          💌 Letter Read Successfully
          <br />
          <br />
          Warning:
          <br />
          This letter was written by a man
          completely in love with you.
          ❤️
        </motion.div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "25px",
          }}
        >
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
              fontWeight: 700,
              background:
                "linear-gradient(135deg,#E6B7A9,#D4AF37)",
              color: "#111",
              boxShadow:
                "0 0 25px rgba(212,175,55,.35)",
            }}
          >
            ❤️ Continue Our Story
          </motion.button>
        </div>
      </motion.div>
    )}
  </motion.div>
</motion.div>


);
}

function FloatingDust() {
return (
<>
{[...Array(35)].map((_, i) => (
<motion.div
key={i}
animate={{
y: [-20, 20, -20],
opacity: [0.2, 0.8, 0.2],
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
background: "#F7E7B4",
}}
/>
))}
</>
);
}
