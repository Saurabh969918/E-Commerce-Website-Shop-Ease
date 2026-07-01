import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import { FaShippingFast, FaShieldAlt, FaHeadset, FaUndoAlt } from "react-icons/fa";

function About() {
    return (
        <>
            <Navbar />

            <div className="bg-gray-100 min-h-screen pt-24 pb-10">

                {/* Hero Section */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
                    <div className="max-w-6xl mx-auto px-5 text-center">
                        <h1 className="text-5xl font-bold">
                            About Our Store
                        </h1>

                        <p className="mt-4 text-lg text-gray-200">
                            Your trusted destination for quality products at affordable prices.
                        </p>
                    </div>
                </div>

                {/* About Content */}
                <div className="max-w-6xl mx-auto px-5 mt-10">

                    <div className="grid md:grid-cols-2 gap-10 items-center">

                        <div>
                            <img
                                src="https://plus.unsplash.com/premium_photo-1681488262364-8aeb1b6aac56?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="About"
                                className="rounded-2xl shadow-xl"
                            />
                        </div>

                        <div>
                            <h2 className="text-4xl font-bold text-gray-800">
                                Who We Are
                            </h2>

                            <p className="mt-5 text-gray-600 leading-8">
                                We are an online shopping platform dedicated to
                                delivering high-quality products with fast shipping
                                and secure payment options. Our goal is to provide
                                customers with a simple, safe, and enjoyable shopping
                                experience.
                            </p>

                            <div className="grid grid-cols-2 gap-5 mt-8">

                                <div className="bg-white shadow rounded-xl p-5 text-center">
                                    <h3 className="text-3xl font-bold text-blue-600">
                                        500+
                                    </h3>
                                    <p className="text-gray-500">
                                        Products
                                    </p>
                                </div>

                                <div className="bg-white shadow rounded-xl p-5 text-center">
                                    <h3 className="text-3xl font-bold text-blue-600">
                                        1000+
                                    </h3>
                                    <p className="text-gray-500">
                                        Happy Customers
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Features */}

                    <div className="mt-16">

                        <h2 className="text-4xl font-bold text-center">
                            Why Choose Us?
                        </h2>

                        <div className="grid md:grid-cols-4 gap-6 mt-10">

                            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
                                <FaShippingFast className="text-5xl text-blue-600 mx-auto" />
                                <h3 className="font-bold text-xl mt-4">
                                    Fast Delivery
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Quick and reliable delivery service.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
                                <FaShieldAlt className="text-5xl text-green-600 mx-auto" />
                                <h3 className="font-bold text-xl mt-4">
                                    Secure Payment
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    100% safe and secure payment gateway.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
                                <FaHeadset className="text-5xl text-orange-500 mx-auto" />
                                <h3 className="font-bold text-xl mt-4">
                                    24/7 Support
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Friendly customer support anytime.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
                                <FaUndoAlt className="text-5xl text-red-500 mx-auto" />
                                <h3 className="font-bold text-xl mt-4">
                                    Easy Return
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Hassle-free return policy.
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Mission */}

                    <div className="bg-white rounded-2xl shadow-lg p-8 mt-16">

                        <h2 className="text-3xl font-bold text-center text-blue-600">
                            Our Mission
                        </h2>

                        <p className="text-center text-gray-600 mt-5 leading-8 max-w-3xl mx-auto">
                            Our mission is to make online shopping easy,
                            affordable, and trustworthy by offering premium
                            quality products, excellent customer service,
                            and secure shopping for everyone.
                        </p>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default About;