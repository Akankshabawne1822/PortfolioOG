import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function ContactMe() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setMessage("");

    emailjs
      .sendForm(
        "service_djyvtbt", // 🔹 Replace with your EmailJS service ID
        "__ejs-test-mail-service_", // 🔹 Replace with your EmailJS template ID
        form.current,
        "Q3ufv0w9Gg9kVVnyS" // 🔹 Replace with your EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setMessage("✅ Message sent successfully!");
          setIsSending(false);
          form.current.reset();
        },
        (error) => {
          console.error(error.text);
          setMessage("❌ Failed to send message. Please try again.");
          setIsSending(false);
        }
      );
  };

  return (
    <div id="contact" className="py-20">
      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        Contact Me
      </h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-3xl mx-auto grid grid-cols-1 gap-6 bg-white p-8 rounded-xl shadow-lg"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          className="border p-3 rounded-lg"
          defaultValue="Akanksha Bawane"
          required
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          className="border p-3 rounded-lg"
          defaultValue="akankshabawne@gmail.com"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          className="border p-3 rounded-lg"
          required
        ></textarea>

        <button
          type="submit"
          disabled={isSending}
          className={`px-6 py-3 text-white rounded-lg font-semibold ${
            isSending
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </form>

      {message && (
        <p className="text-center text-white mt-4 font-medium">{message}</p>
      )}

      <div className="text-center text-white mt-8 space-y-2">
        <p>
          Email:{" "}
          <a
            href="mailto:akankshabawne920@gmail.com"
            className="text-blue-400 hover:underline"
          >
            akankshabawne920@gmail.com
          </a>
        </p>
        <p>
          Phone: <span className="text-blue-400">+91 </span>
        </p>
        <p>
          <a
            href="https://www.linkedin.com/in/akanksha-bawne-578878326/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            LinkedIn
          </a>{" "}
          |{" "}
          <a
            href="https://github.com/Akankshaabawne1822"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline ml-2"
          >
            GitHub
          </a>
        </p>
      </div>
    </div>
  );
}

export default ContactMe;
