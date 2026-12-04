import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Draggable from "react-draggable";

export default function Window({
  title,
  children,
  onClose
}) {

  const [isMinimized, setIsMinimized] =
    useState(false);

  const nodeRef = useRef(null);

  const [isMaximized, setIsMaximized] =
    useState(false);

  return (

    <Draggable
      nodeRef={nodeRef}
      handle=".window-header"
      disabled={isMaximized}
    >
      <div
        ref={nodeRef}
        style={{
          position: "absolute",
          top: isMaximized ? "0" : "80px",
          left: isMaximized ? "0" : "250px",
          width: isMaximized ? "100vw" : "800px",
          maxWidth: isMaximized ? "100vw" : "92vw",
          height: isMinimized
            ? "40px"
            : isMaximized
            ? "100vh"
            : "500px",
          maxHeight: isMaximized ? "100vh" : "82vh",
          zIndex: 999
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          style={{
            width: "100%",
            height: "100%",
            background: "#ffffff",
            borderRadius: isMaximized ? "0" : "14px",
            overflow: "hidden",
            boxShadow: "0px 20px 50px rgba(0,0,0,0.4)"
          }}
        >
          {/* Header */}

          <div
            className="window-header"
            style={{
              height: "40px",
              background: "#000000",
              border : "2px solid red",
              display: "flex",
              alignItems: "center",
              padding: "0 15px",
              gap: "8px",
              cursor:"move"
            }}
          >

            {/* Close */}

            <div
              onClick={onClose}
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "#ff5f57",
                cursor: "pointer"
              }}
            />

            {/* Minimize */}

            <div
              onClick={() =>
                setIsMinimized(
                  !isMinimized
                )
              }
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "#febc2e",
                cursor: "pointer"
              }}
            />

            {/* Maximize */}

            <div
              onClick={() => {
                setIsMinimized(false);
                setIsMaximized(
                  !isMaximized
                );
              }}
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "#28c840",
                cursor: "pointer"
              }}
            />

            <span
              style={{
                marginLeft: "10px",
                fontWeight: "600",
                color: "#ffffff"
              }}
            >
              {title}
            </span>

          </div>

          {/* Content */}

          {!isMinimized && (
            <div
              style={{
                height:
                  "calc(100% - 40px)",
                overflow: "auto",
                padding: "1px",
                color: "#000"
              }}
            >
              {children}
            </div>
          )}
        </motion.div>
      </div>
    </Draggable>

  );
}