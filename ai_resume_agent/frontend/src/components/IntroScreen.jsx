import { useEffect } from "react";

export default function IntroScreen({ onFinish }) {

  useEffect(() => {

    const timer = setTimeout(() => {
      onFinish();
    }, 6000);

    return () => clearTimeout(timer);

  }, [onFinish]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        zIndex: 999999,
      }}
    >
      <video
        autoPlay
        muted
        playsInline
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover"
        }}
      >
        <source
          src="/intro/intro.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
}