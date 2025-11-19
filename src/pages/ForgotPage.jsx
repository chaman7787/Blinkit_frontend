import React, { useState } from 'react'
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPage = () => {
    const [data, setData] = useState({
        email: "",
    })
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target

        setData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const validValue = Object.values(data).every(el => el)

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await Axios({
                ...SummaryApi.forgot_password,
                data: data
            })

            if (response.data.error) {
                toast.error(response.data.message)
            }

            if (response.data.success) {
                toast.success("check your email")
                navigate("/verify-otp", {
                    state: data
                })
                setData({
                    email: "",
                })
            }

        } catch (error) {
            console.error(error);
            toast.error("Something went wrong, please try again later.");
        }
    }

    return (
        <section className="flex justify-center items-center w-full min-h-screen bg-gray-50">
            <div className="bg-white w-full max-w-md mx-auto p-6 rounded-lg shadow-lg">
                <p className="font-semibold text-xl text-center" style={{ color: 'rgb(0, 200, 83)' }}>Forgot Password</p>
                
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-1">
                        <label htmlFor="email" className="text-gray-600">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#00C853] focus:border-[#00C853]"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!validValue}
                        className={`w-full py-3 rounded-lg font-semibold text-white transition duration-300 ${validValue ? "bg-[#00C853] hover:bg-[#00B140]" : "bg-gray-400 cursor-not-allowed"}`}
                    >
                        Send OTP
                    </button>
                </form>

                <p className="text-center mt-4 text-gray-600">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-[#00C853] hover:text-[#00B140]">
                        Login
                    </Link>
                </p>
            </div>
        </section>
    )
}

export default ForgotPage;
