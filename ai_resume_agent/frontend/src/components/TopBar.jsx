import { useEffect, useState } from "react";

export default function TopBar() {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString()
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "35px",
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(20px)",
        color: "white",
        display: "flex",
        alignItems: "center",
        paddingLeft: "15px",
        zIndex: 9999,
      }}
    >
      🍎 Hardik OS

      <div
        style={{
          marginLeft: "auto",
          marginRight: "20px",
          fontWeight: "bold",
        }}
      >
        {time}
      </div>
    </div>
  );
}