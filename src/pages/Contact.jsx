
// import React, { useState } from "react";

// import {
//   MessageCircle,
//   Mail,
//   MapPin,
//   Clock,
//   ArrowRight,
//   Send,
// } from "lucide-react";

// import { FaInstagram } from "react-icons/fa";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   // UPDATE THESE WITH YOUR REAL BUSINESS DETAILS
//   const whatsappNumber = "917006814644";
//   const businessEmail = "shariqfarooq.xr@gmail.com";
//   const instagramUsername = "anmol_kesar_official";

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const subject = encodeURIComponent(formData.subject);
//     const body = encodeURIComponent(
//       `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
//     );

//     window.location.href =
//       `mailto:${businessEmail}?subject=${subject}&body=${body}`;
//   };

//   return (
//     <div className="bg-[#F8F5ED] text-[#17291F]">

//       {/* HERO SECTION */}
//       <section className="relative min-h-[350px] flex items-center justify-center">
//         <img
//           src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800"
//           alt="Beautiful Kashmir landscape"
//           className="absolute inset-0 w-full h-full object-cover"
//         />

//         <div className="absolute inset-0 bg-[#17291F]/75"></div>

//         <div className="relative z-10 text-center px-6 py-24">
//           <p className="text-[#D6B36A] uppercase tracking-[5px] text-sm mb-4">
//             We Are Here For You
//           </p>

//           <h1 className="text-4xl md:text-6xl font-bold text-white mb-5">
//             Contact Us
//           </h1>

//           <p className="text-gray-200 text-lg max-w-2xl mx-auto">
//             Have a question about our saffron or dry fruits?
//             We'd love to hear from you.
//           </p>

//           <div className="w-20 h-1 bg-[#C49A45] mx-auto mt-7"></div>
//         </div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="text-center max-w-3xl mx-auto px-6 py-16">
//         <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
//           Get In Touch
//         </p>

//         <h2 className="text-3xl md:text-4xl font-bold mb-5">
//           Let's Connect With You
//         </h2>

//         <p className="text-gray-600 leading-8">
//           At Anmol Kesar Co., customer satisfaction matters to us.
//           Whether you need product information, want to place an
//           order or have a question, our team is happy to help.
//         </p>
//       </section>

//       {/* CONTACT CARDS */}
//       <section className="max-w-7xl mx-auto px-6 pb-16">
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

//           {/* WhatsApp */}
//           <a
//             href={`https://wa.me/${whatsappNumber}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-white rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
//           >
//             <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
//               <MessageCircle className="text-green-600" size={32} />
//             </div>

//             <h3 className="font-bold text-xl mb-2">WhatsApp</h3>

//             <p className="text-gray-500 text-sm mb-4">
//               Chat with us directly.
//             </p>

//             <span className="text-green-600 font-semibold flex items-center justify-center gap-2">
//               Message Us <ArrowRight size={16} />
//             </span>
//           </a>

//           {/* Instagram */}
//           <a
//             href={`https://instagram.com/${instagramUsername}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-white rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
//           >
//             <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-5">
// <FaInstagram className="text-pink-600" size={32} />            </div>

//             <h3 className="font-bold text-xl mb-2">Instagram</h3>

//             <p className="text-gray-500 text-sm mb-4">
//               Follow our latest updates.
//             </p>

//             <span className="text-pink-600 font-semibold flex items-center justify-center gap-2">
//               Follow Us <ArrowRight size={16} />
//             </span>
//           </a>

//           {/* Email */}
//           <a
//             href={`mailto:${businessEmail}`}
//             className="bg-white rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
//           >
//             <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-5">
//               <Mail className="text-[#B58B3D]" size={32} />
//             </div>

//             <h3 className="font-bold text-xl mb-2">Email Us</h3>

//             <p className="text-gray-500 text-sm mb-4">
//               Send us your queries.
//             </p>

//             <span className="text-[#B58B3D] font-semibold flex items-center justify-center gap-2">
//               Write to Us <ArrowRight size={16} />
//             </span>
//           </a>

//           {/* Location */}
//           <div className="bg-white rounded-2xl p-7 text-center shadow-md">
//             <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-5">
//               <MapPin className="text-blue-600" size={32} />
//             </div>

//             <h3 className="font-bold text-xl mb-2">Our Location</h3>

//             <p className="text-gray-500 text-sm mb-4">
//               Proudly connected to Kashmir.
//             </p>

//             <span className="text-blue-600 font-semibold">
//               Kashmir, India
//             </span>
//           </div>

//         </div>
//       </section>

//       {/* CONTACT FORM */}
//       <section className="bg-white py-20">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

//           {/* LEFT CONTENT */}
//           <div>
//             <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
//               Send Us A Message
//             </p>

//             <h2 className="text-3xl md:text-4xl font-bold mb-6">
//               We'd Love To Hear From You
//             </h2>

//             <p className="text-gray-600 leading-8 mb-8">
//               Have questions about our premium Kashmiri saffron,
//               dry fruits, orders or delivery? Fill out the form
//               and get in touch with us.
//             </p>

//             <div className="space-y-6">

//               <div className="flex gap-4 items-center">
//                 <div className="bg-[#F8F5ED] p-3 rounded-full">
//                   <MapPin className="text-[#B58B3D]" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold">Location</h4>
//                   <p className="text-gray-500">
//                     Kashmir, Jammu & Kashmir, India
//                   </p>
//                 </div>
//               </div>

//               <div className="flex gap-4 items-center">
//                 <div className="bg-[#F8F5ED] p-3 rounded-full">
//                   <Mail className="text-[#B58B3D]" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold">Email</h4>
//                   <p className="text-gray-500">
//                     {businessEmail}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex gap-4 items-center">
//                 <div className="bg-[#F8F5ED] p-3 rounded-full">
//                   <Clock className="text-[#B58B3D]" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold">Customer Support</h4>
//                   <p className="text-gray-500">
//                     Contact us for product and order enquiries.
//                   </p>
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* RIGHT FORM */}
//           <div className="bg-[#F8F5ED] p-7 md:p-10 rounded-2xl shadow-sm">

//             <h3 className="text-2xl font-bold mb-7">
//               Send Your Message
//             </h3>

//             <form onSubmit={handleSubmit} className="space-y-5">

//               <div>
//                 <label className="block text-sm font-semibold mb-2">
//                   Your Name
//                 </label>

//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter your name"
//                   required
//                   className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-2">
//                   Email Address
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email"
//                   required
//                   className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-2">
//                   Subject
//                 </label>

//                 <input
//                   type="text"
//                   name="subject"
//                   value={formData.subject}
//                   onChange={handleChange}
//                   placeholder="What is your enquiry about?"
//                   required
//                   className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-2">
//                   Your Message
//                 </label>

//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   placeholder="Write your message here..."
//                   rows="5"
//                   required
//                   className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white resize-none"
//                 ></textarea>
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-[#17291F] text-white py-4 rounded-lg font-semibold flex justify-center items-center gap-3 hover:bg-[#C49A45] transition duration-300"
//               >
//                 Send Message
//                 <Send size={18} />
//               </button>

//               <p className="text-xs text-gray-500">
//                 Your email application will open with your message prepared.
//               </p>

//             </form>
//           </div>
//         </div>
//       </section>

//       {/* BOTTOM CTA */}
//       <section className="bg-[#17291F] py-16 px-6 text-center">
//         <MessageCircle className="text-[#D6B36A] mx-auto mb-5" size={42} />

//         <h2 className="text-3xl md:text-4xl text-white font-bold mb-4">
//           We're Just A Message Away
//         </h2>

//         <p className="text-gray-300 mb-8">
//           Connect with Anmol Kesar Co. and discover the taste of Kashmir.
//         </p>

//         <a
//           href={`https://wa.me/${whatsappNumber}`}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center gap-3 bg-[#C49A45] text-[#17291F] px-8 py-4 rounded-lg font-bold hover:bg-[#D6B36A] transition"
//         >
//           Chat On WhatsApp
//           <ArrowRight size={20} />
//         </a>
//       </section>

//     </div>
//   );
// };

// export default Contact;

import React, { useState } from "react";

import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Send,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // BUSINESS DETAILS
  const whatsappNumber = "917006814644";
  const businessEmail = "shariqfarooq.xr@gmail.com";
  const instagramUsername = "anmol_kesar_official";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT CONTACT FORM TO BACKEND
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      setStatus({
        type: "success",
        message: data.message || "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8F5ED] text-[#17291F]">

      {/* HERO SECTION */}
      <section className="relative min-h-[350px] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800"
          alt="Beautiful Kashmir landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#17291F]/75"></div>

        <div className="relative z-10 text-center px-6 py-24">
          <p className="text-[#D6B36A] uppercase tracking-[5px] text-sm mb-4">
            We Are Here For You
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5">
            Contact Us
          </h1>

          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            Have a question about our saffron or dry fruits?
            We'd love to hear from you.
          </p>

          <div className="w-20 h-1 bg-[#C49A45] mx-auto mt-7"></div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="text-center max-w-3xl mx-auto px-6 py-16">
        <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
          Get In Touch
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          Let's Connect With You
        </h2>

        <p className="text-gray-600 leading-8">
          At Anmol Kesar Co., customer satisfaction matters to us.
          Whether you need product information, want to place an
          order or have a question, our team is happy to help.
        </p>
      </section>

      {/* CONTACT CARDS */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* WHATSAPP */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <MessageCircle className="text-green-600" size={32} />
            </div>

            <h3 className="font-bold text-xl mb-2">WhatsApp</h3>

            <p className="text-gray-500 text-sm mb-4">
              Chat with us directly.
            </p>

            <span className="text-green-600 font-semibold flex items-center justify-center gap-2">
              Message Us <ArrowRight size={16} />
            </span>
          </a>

          {/* INSTAGRAM */}
          <a
            href={`https://instagram.com/${instagramUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-5">
              <FaInstagram className="text-pink-600" size={32} />
            </div>

            <h3 className="font-bold text-xl mb-2">Instagram</h3>

            <p className="text-gray-500 text-sm mb-4">
              Follow our latest updates.
            </p>

            <span className="text-pink-600 font-semibold flex items-center justify-center gap-2">
              Follow Us <ArrowRight size={16} />
            </span>
          </a>

          {/* EMAIL */}
          <a
            href={`mailto:${businessEmail}`}
            className="bg-white rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-5">
              <Mail className="text-[#B58B3D]" size={32} />
            </div>

            <h3 className="font-bold text-xl mb-2">Email Us</h3>

            <p className="text-gray-500 text-sm mb-4">
              Send us your queries.
            </p>

            <span className="text-[#B58B3D] font-semibold flex items-center justify-center gap-2">
              Write to Us <ArrowRight size={16} />
            </span>
          </a>

          {/* LOCATION */}
          <div className="bg-white rounded-2xl p-7 text-center shadow-md">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-5">
              <MapPin className="text-blue-600" size={32} />
            </div>

            <h3 className="font-bold text-xl mb-2">Our Location</h3>

            <p className="text-gray-500 text-sm mb-4">
              Proudly connected to Kashmir.
            </p>

            <span className="text-blue-600 font-semibold">
              Kashmir, India
            </span>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>
            <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
              Send Us A Message
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We'd Love To Hear From You
            </h2>

            <p className="text-gray-600 leading-8 mb-8">
              Have questions about our premium Kashmiri saffron,
              dry fruits, orders or delivery? Fill out the form
              and get in touch with us.
            </p>

            <div className="space-y-6">

              <div className="flex gap-4 items-center">
                <div className="bg-[#F8F5ED] p-3 rounded-full">
                  <MapPin className="text-[#B58B3D]" />
                </div>
                <div>
                  <h4 className="font-bold">Location</h4>
                  <p className="text-gray-500">
                    Kashmir, Jammu & Kashmir, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-[#F8F5ED] p-3 rounded-full">
                  <Mail className="text-[#B58B3D]" />
                </div>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-gray-500">
                    {businessEmail}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-[#F8F5ED] p-3 rounded-full">
                  <Clock className="text-[#B58B3D]" />
                </div>
                <div>
                  <h4 className="font-bold">Customer Support</h4>
                  <p className="text-gray-500">
                    Contact us for product and order enquiries.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-[#F8F5ED] p-7 md:p-10 rounded-2xl shadow-sm">

            <h3 className="text-2xl font-bold mb-7">
              Send Your Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  maxLength={150}
                  className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                  maxLength={200}
                  className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  maxLength={5000}
                  className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-[#C49A45] bg-white resize-none"
                ></textarea>
              </div>

              {/* SUCCESS / ERROR MESSAGE */}
              {status.message && (
                <p
                  role="status"
                  className={`text-sm font-medium ${
                    status.type === "success"
                      ? "text-green-700"
                      : "text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#17291F] text-white py-4 rounded-lg font-semibold flex justify-center items-center gap-3 hover:bg-[#C49A45] transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>

              <p className="text-xs text-gray-500 text-center">
                Your message will be securely submitted to our team.
              </p>

            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#17291F] py-16 px-6 text-center">
        <MessageCircle className="text-[#D6B36A] mx-auto mb-5" size={42} />

        <h2 className="text-3xl md:text-4xl text-white font-bold mb-4">
          We're Just A Message Away
        </h2>

        <p className="text-gray-300 mb-8">
          Connect with Anmol Kesar Co. and discover the taste of Kashmir.
        </p>

        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#C49A45] text-[#17291F] px-8 py-4 rounded-lg font-bold hover:bg-[#D6B36A] transition"
        >
          Chat On WhatsApp
          <ArrowRight size={20} />
        </a>
      </section>

    </div>
  );
};

export default Contact;
