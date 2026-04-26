import React, { useRef } from "react";
import emailjs from "emailjs-com";

function ContactMe() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_3moqdgm",
        "template_tmx3udd",
        form.current,
        "Q3ufv0w9Gg9kVVnyS"
      )
      .then(
        (result) => {
          alert("Message sent successfully ✅");
          form.current.reset();
        },
        (error) => {
          alert("Something went wrong ❌");
        }
      );
  };

  return (
    <section className="bg-black text-white min-h-screen flex items-center justify-center px-6">
      <div className="max-w-3xl w-full bg-[#111] p-10 rounded-2xl shadow-2xl">
        
        <h2 className="text-4xl font-bold text-center mb-6 tracking-wide">
          Contact Me
        </h2>

        <p className="text-gray-400 text-center mb-8">
          Feel free to reach out for collaborations or just a friendly hello 👋
        </p>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          
          <div>
            <label className="block text-sm mb-2 text-gray-300">Your Name</label>
            <input
              type="text"
              name="user_name"
              required
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-white transition"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Email</label>
            <input
              type="email"
              name="user_email"
              required
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-white transition"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Message</label>
            <textarea
              name="message"
              rows="4"
              required
              placeholder="Write your message..."
              className="w-full p-3 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-white transition"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
          >
            Send Message
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          © 2026 Your Name. All rights reserved.
        </p>
      </div>
    </section>
  );
}

export default ContactMe;