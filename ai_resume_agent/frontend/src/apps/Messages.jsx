import { useState } from "react";

export default function Messages() {

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendMessage = () => {

    const mailBody = `

Name: ${name}

Company: ${company}

Email: ${email}

Message:

${message}

`;

    const mailtoLink =
      `mailto:kartikeydixit510@gmail.com?subject=Recruiter Message&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoLink;
  };

  return (

    <div>

      <h2>Message Kartikey</h2>

      <input
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <textarea
        rows={5}
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />
      <br />

      <button onClick={sendMessage}>
        Send Message
      </button>

    </div>

  );
}