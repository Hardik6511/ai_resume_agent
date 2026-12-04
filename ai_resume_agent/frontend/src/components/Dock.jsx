import { motion } from "framer-motion";

export default function Dock({ setActiveApp }) {
  const iconStyle = {
    cursor: "pointer",
    fontSize: "32px",
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(255,255,255,0.15)",
        backdropFilter: "blur(20px)",
        padding: "12px 20px",
        borderRadius: "20px",
        display: "flex",
        gap: "20px",
        zIndex: 999,
      }}
    >
      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() => setActiveApp("chat")}
      >
        🤖
      </motion.span>

      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() => setActiveApp("gallery")}
      >
        🏞
      </motion.span>

      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() => setActiveApp("resume")}
      >
        📄
      </motion.span>

      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() => setActiveApp("mail")}
      >
        📧
      </motion.span>

      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() => setActiveApp("messages")}
      >
        💬
      </motion.span>

      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() => setActiveApp("projects")}
      >
        📂
      </motion.span>

      <motion.span
        whileHover={{
          scale: 1.4,
          y: -8,
        }}
        style={iconStyle}
        onClick={() =>
          window.open(
            "https://github.com/Kartikey231",
            "_blank"
          )
        }
      >
        🐙
      </motion.span>
    </div>
  );
}