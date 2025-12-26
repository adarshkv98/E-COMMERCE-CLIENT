import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    // For now, just show an alert (UI only)
    alert(`Message sent!\nName: ${name}\nEmail: ${email}\nMessage: ${message}`);

    // Clear form after submission
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-200 via-gray-100 to-gray-300 text-gray-900 flex items-center justify-center px-4">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10">

        {/* LEFT – INFO */}
        <div className="space-y-6">
          <h1 className="text-5xl font-extrabold leading-tight">
            Get in <span className="text-orange-500">Touch</span>
          </h1>

          <p className="text-gray-700 max-w-md">
            Have questions, feedback, or need help?  
            We’d love to hear from you. Reach out anytime.
          </p>

          <div className="space-y-4 text-gray-700">
            <div className="flex items-center gap-4">
              <Mail className="text-orange-500" />
              <span>adasrhkv224@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-orange-500" />
              <span>+91 95443 89723</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-orange-500" />
              <span>kannur, Kerala, India</span>
            </div>
          </div>
        </div>

        {/* RIGHT – FORM */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Send us a message</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-300
                         focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-300
                         focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
              required
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-300
                         focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 resize-none"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full
                         bg-orange-500 hover:bg-orange-600 transition font-semibold text-white"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
