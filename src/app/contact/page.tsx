
// import Footer    from "@/components/Footer";
// import { main } from "motion/react-client";
// import Image from "next/image";

// export default function Contact() {
//   return (
//     <main className="min-h-screen bg-black/ [0.96] antialiased bg-grid-white/[0.02]">
//       <h1 className="text-2xl text-center">Contact us</h1>
       
//       <Footer />
//     </main>
//   );
// }

import React from "react";
import { Meteors } from "@/components/ui/meteors";

export default function ContactUs() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 overflow-hidden">
      {/* Full-screen meteor animation */}
      <div className="absolute inset-0 z-0">
        <Meteors number={30} />
      </div>

      {/* Contact Form */}
      <div className="relative z-10 w-full max-w-2xl px-4 mt-10">
        <div className="flex flex-col items-start justify-center gap-6 px-6 py-10">
          {/* Heading */}
          <h1 className="text-4xl font-bold text-white">Contact Us</h1>
          <p className="text-slate-300">
            Reach out to us using the form below. We’ll get back to you shortly!
          </p>

          {/* Form */}
          <form className="w-full flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="rounded-lg bg-black/50 px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="rounded-lg bg-black/50 px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="rounded-lg bg-black/50 px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            ></textarea>

            {/* Centered Button with Gray Gradient */}
            <div className="w-full flex justify-center mt-2">
              <button
                type="submit"
                className="rounded-lg px-6 py-2 text-white bg-gradient-to-r from-gray-600 via-gray-500 to-gray-600 hover:from-gray-700 hover:to-gray-700 transition border border-gray-700 shadow-md"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
