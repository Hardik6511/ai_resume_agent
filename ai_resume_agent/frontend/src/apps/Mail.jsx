export default function Mail() {

  const email =
    "kartikeydixit510@gmail.com";

  return (

    <div>

      <h2>Contact Me</h2>

      <p>Email:</p>

      <h3>{email}</h3>

      <button
        onClick={() =>
          window.location.href =
          `mailto:${email}`
        }
      >
        Send Mail
      </button>

    </div>

  );

}