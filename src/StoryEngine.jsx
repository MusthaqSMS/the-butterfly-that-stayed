import { useState } from "react";

import OpeningScene from "./scenes/OpeningScene";
import Chapter1 from "./scenes/Chapter1";
import Chapter2 from "./scenes/Chapter2";
import Chapter3 from "./scenes/Chapter3";
import Chapter4 from "./scenes/Chapter4";
import Chapter5 from "./scenes/chapter5";
import Chapter6 from "./scenes/Chapter6";
import Chapter6_5 from "./scenes/Chapter6_5";
import Chapter7 from "./scenes/Chapter7";
import Chapter8 from "./scenes/Chapter8";
import ProposalScene from "./scenes/ProposalScene";
import CelebrationScene from "./scenes/CelebrationScene";
import EndingScene from "./scenes/EndingScene";

export default function StoryEngine() {
  const [scene, setScene] = useState("opening");

  return (
    <>
      {scene === "opening" && (
        <OpeningScene
          onEnter={() => setScene("chapter1")}
        />
      )}

      {scene === "chapter1" && (
        <Chapter1
          onContinue={() => setScene("chapter2")}
        />
      )}

      {scene === "chapter2" && (
        <Chapter2
          onContinue={() => setScene("chapter3")}
        />
      )}

      {scene === "chapter3" && (
        <Chapter3
          onContinue={() => setScene("chapter4")
          }
        />
      )}

      {scene === "chapter4" && (
        <Chapter4
          onContinue={() => setScene("chapter5")
          }
        />
      )}

      {scene === "chapter5" && (
        <Chapter5
          onContinue={() => setScene("chapter6")
          }
        />
      )}

      {scene === "chapter6" && (
        <Chapter6
          onContinue={() => setScene("chapter6_5")}
        />
      )}

      {scene === "chapter6_5" && (
        <Chapter6_5
          onContinue={() => setScene("chapter7")}
        />
      )}

      {scene === "chapter7" && (
        <Chapter7
          onContinue={() => setScene("chapter8")}
        />
      )}

      {scene === "chapter8" && (
        <Chapter8
          onProposal={() => setScene("proposal")}
        />
      )}

      {scene === "proposal" && (
        <ProposalScene
          onYes={() => setScene("celebration")}
        />
      )}

      {scene === "celebration" && (
        <CelebrationScene
          onFinish={() => setScene("ending")}
        />
      )}

      {scene === "ending" && (
        <EndingScene />
      )}
    </>
  );
}