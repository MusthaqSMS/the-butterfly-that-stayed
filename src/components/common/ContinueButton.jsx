export default function ContinueButton({
  text,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "18px 40px",
        borderRadius: 999,
        border: "none",
        cursor: "pointer",
        background:
          "linear-gradient(135deg,#E6B7A9,#D4AF37)",
        color: "#000",
        fontSize: "1rem",
        marginTop: 40,
      }}
    >
      {text}
    </button>
  );
}