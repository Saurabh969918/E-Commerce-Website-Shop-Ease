import { useState } from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    function sendMessage(e) {
        e.preventDefault();

        alert("Message Sent Successfully!");

        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100 pt-24 pb-10">

                <div className="max-w-7xl mx-auto px-5">

                    {/* Hero Section */}
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl text-white text-center py-14 px-6 shadow-xl">

                        <h1 className="text-5xl font-bold">
                            Contact Us
                        </h1>

                        <p className="mt-4 text-lg text-gray-100">
                            Have any questions? We'd love to hear from you.
                        </p>

                    </div>

                    {/* Contact Cards */}

                    <div className="grid md:grid-cols-3 gap-6 mt-10">

                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300">
                            <div className="text-5xl">📍</div>

                            <h2 className="text-2xl font-bold mt-4">
                                Address
                            </h2>

                            <p className="text-gray-500 mt-3">
                                Pune, Maharashtra, India
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300">
                            <div className="text-5xl">📞</div>

                            <h2 className="text-2xl font-bold mt-4">
                                Phone
                            </h2>

                            <p className="text-gray-500 mt-3">
                                +91 9876543210
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300">
                            <div className="text-5xl">📧</div>

                            <h2 className="text-2xl font-bold mt-4">
                                Email
                            </h2>

                            <p className="text-gray-500 mt-3">
                                support@shop.com
                            </p>
                        </div>

                    </div>

                    {/* Contact Form + Map */}

                    <div className="grid md:grid-cols-2 gap-8 mt-12">

                        {/* Form */}

                        <div className="bg-white rounded-2xl shadow-xl p-8">

                            <h2 className="text-3xl font-bold text-center mb-8">
                                Send Message
                            </h2>

                            <form onSubmit={sendMessage} className="space-y-5">

                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />

                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Subject"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />

                                <textarea
                                    rows="6"
                                    placeholder="Write your message..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                ></textarea>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-cyan-500 hover:to-blue-600 text-white py-4 rounded-xl text-lg font-bold transition duration-300"
                                >
                                    Send Message
                                </button>

                            </form>

                        </div>

                        {/* Google Map */}

                        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

                            <iframe
                                title="Google Map"
                                src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
                                className="w-full h-full min-h-[600px]"
                                loading="lazy"
                            ></iframe>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Contact;