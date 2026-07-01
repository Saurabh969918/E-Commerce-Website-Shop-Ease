import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";


function Create_account() {
   

    const [user_name, setUserName] = useState("");
    const [user_mobile, setUserMobile] = useState("");
    const [user_email, setUserEmail] = useState("");
    const [user_password, setUserPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();


    function formsubmit(e) {
        e.preventDefault();

        const obj = {
            user_name: user_name,
            user_mobile: user_mobile,
            user_email: user_email,
            user_password: user_password
        };

        console.log(obj);

        axios.post("https://a2zithub.org/dairy/abi/user_register", obj)
            .then((res) => {

               

                if (res.data.status === "success") {

                    alert("Account Created Successfully");
                    navigate("/login")

                   

                } else {
                    alert("Account Already Exists");
                }

            })
           
    }

    return (
        <>
            <Navbar />
            <br /><br /><br />

            <div className="min-h-screen flex justify-center items-center bg-gray-100">

                <div className="bg-white shadow-lg rounded-lg p-8 w-96">

                    <h2 className="text-3xl font-bold text-center mb-5">
                        Create Account
                    </h2>

                    <p className="text-center text-green-600 mb-3">
                        {message}
                    </p>

                    <form onSubmit={formsubmit}>

                        <input
                            type="text"
                            placeholder="Full Name"
                            onChange={(e) => setUserName(e.target.value)}
                            className="w-full border p-3 rounded mb-3"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            onChange={(e) => setUserEmail(e.target.value)}
                            className="w-full border p-3 rounded mb-3"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Mobile Number"
                            onChange={(e) => setUserMobile(e.target.value)}
                            className="w-full border p-3 rounded mb-3"
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            onChange={(e) => setUserPassword(e.target.value)}
                            className="w-full border p-3 rounded mb-4"
                            required
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-center mt-4">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-blue-600 font-semibold"
                        >
                            Login
                        </Link>
                    </p>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Create_account;