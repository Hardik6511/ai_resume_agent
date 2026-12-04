import { useState } from "react";

export default function Gallery() {
  const certificates = [
    {
      image: "/certificates/aws.jpeg",
      title: "AWS Cloud Practitioner",
      issuer: "Amazon",
    },
    {
      image: "/certificates/cert2.png",
      title: "Certificate 2",
      issuer: "Issuer Name",
    },
    {
      image: "/certificates/cert3.jpg",
      title: "Certificate 3",
      issuer: "Issuer Name",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(null);

  const openImage = (index) => {
    setCurrentIndex(index);
  };

  const closeImage = () => {
    setCurrentIndex(null);
  };

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % certificates.length);
  };

  const previousImage = () => {
    setCurrentIndex(
      (currentIndex - 1 + certificates.length) % certificates.length
    );
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
  };

  const activeCert =
    currentIndex !== null ? certificates[currentIndex] : null;

  return (
    <div>
      <h2>Certificates Gallery</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        {certificates.map((cert, index) => (
          <div
            key={index}
            onClick={() => openImage(index)}
            style={{
              cursor: "pointer",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <img
              src={cert.image}
              alt={cert.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "12px",
                display: "block",
              }}
            />
            <div style={{ marginTop: "8px" }}>
              <div>
                <strong>{cert.title}</strong>
              </div>
              <div style={{ fontSize: "14px", opacity: 0.8 }}>
                {cert.issuer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeCert && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.92)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
          }}
        >
          <img
            src={activeCert.image}
            alt={activeCert.title}
            style={{
              maxWidth: "90%",
              maxHeight: "75%",
              borderRadius: "12px",
            }}
          />

          <div style={{ marginTop: "12px", textAlign: "center", color: "#fff" }}>
            <div>
              <strong>{activeCert.title}</strong>
            </div>
            <div style={{ fontSize: "14px", opacity: 0.85 }}>
              {activeCert.issuer}
            </div>
          </div>

          <div
            style={{
              marginTop: "16px",
              display: "flex",
              gap: "10px",
            }}
          >
            <button onClick={previousImage} style={buttonStyle}>
              ⬅ Previous
            </button>

            <button onClick={closeImage} style={buttonStyle}>
              ✖ Close
            </button>

            <button onClick={nextImage} style={buttonStyle}>
              Next ➡
            </button>
          </div>
        </div>
      )}
    </div>
  );
}