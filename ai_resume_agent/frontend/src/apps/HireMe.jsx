import { useState } from "react";

export default function HireMe() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const sendOffer = async () => {
    setSubmitting(true);

    try {
      const baseUrl = import.meta.env.VITE_API_URL || "";
      const response = await fetch(`${baseUrl}/api/v1/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
          role,
          location,
          salary,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      alert("Message Sent Successfully");
      setCompany("");
      setRole("");
      setLocation("");
      setSalary("");
      setMessage("");
    } catch (error) {
      console.error("Send offer error:", error);
      alert("Could not send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Hire Kartikey</h2>

      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      <br /><br />

      <textarea
        rows="5"
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button type="button" onClick={sendOffer} disabled={submitting}>
        {submitting ? "Sending..." : "Send Offer"}
      </button>
    </div>
  );
}