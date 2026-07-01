import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import profileImg from "../assets/sar.png";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        
    });

    function logout() {
        localStorage.removeItem("token");
        alert("Logout Successfully");
        navigate("/login");
    }

    useEffect(() => {

        const obj = {
            token: localStorage.getItem("token")
        };

        // 👉 येथे profile API वापरा
        axios.post("https://a2zithub.org/dairy/abi/user_profile", obj)
            .then((res) => {
                console.log(res.data.data);

                setUser(res.data.data);
            })
            
    }, []);

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100 pt-24 pb-10">

                <div className="max-w-6xl mx-auto px-5">

                    <div className="grid lg:grid-cols-3 gap-8">

                        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">

                            <img
                                src={profileImg}
                                alt="Profile"
                                className="w-40 h-40 rounded-full border-4 border-blue-500 object-cover mx-auto"
                            />

                            <h2 className="text-3xl font-bold mt-5">
                                {user.user_name}
                            </h2>

                            <div className="mt-8 space-y-3">

                                <Link
                                    to="/profile"
                                    className="block bg-blue-50 rounded-xl py-3 hover:bg-blue-600 hover:text-white"
                                >
                                    👤 My Profile
                                </Link>

                                <Link
                                    to="/order_list"
                                    className="block bg-blue-50 rounded-xl py-3 hover:bg-blue-600 hover:text-white"
                                >
                                    📦 My Orders
                                </Link>

                                <Link
                                    to="/cart"
                                    className="block bg-blue-50 rounded-xl py-3 hover:bg-blue-600 hover:text-white"
                                >
                                    🛒 My Cart
                                </Link>

                                <button
                                    onClick={logout}
                                    className="w-full bg-red-500 text-white rounded-xl py-3 hover:bg-red-600"
                                >
                                    Logout
                                </button>

                            </div>

                        </div>

                        <div className="lg:col-span-2 bg-white rounded-3xl shadow-2xl p-10">

                            <h1 className="text-4xl font-bold text-blue-600 mb-8">
                                Personal Information
                            </h1>
                         

                            <div className="grid md:grid-cols-2 gap-6">

                                <div>
                               
                                    <label>Name</label>

                                    <input
                                        type="text"
                                        value={user.user_name}
                                        readOnly
                                        className="w-full border rounded-lg p-3 mt-2"
                                    />
                                </div>

                                <div>
                                    <label>Mobile</label>

                                    <input
                                        type="text"
                                        value={user.user_mobile || ""}
                                        readOnly
                                        className="w-full border rounded-lg p-3 mt-2"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label>Email</label>

                                    <input
                                        type="email"
                                        value={user.user_email || ""}
                                        readOnly
                                        className="w-full border rounded-lg p-3 mt-2"
                                    />
                                </div>
                                 <div className="md:col-span-2">
                                    <label>Address</label>

                                    <input
                                        type="text"
                                        value={user.user_address || ""}
                                        readOnly
                                        className="w-full border rounded-lg p-3 mt-2"
                                    />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Profile;