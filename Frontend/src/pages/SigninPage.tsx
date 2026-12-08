import React, { useContext, useState } from 'react'
//import { userSigin } from '../services/UserService';
import { toast } from 'react-toastify';
import { config } from '../utils/config';
import { UserContext } from '../App';
import { mockSignin } from '../mock/MockAuthService';

export default function UserSigninPage() {
    const context = useContext(UserContext)
    const { setUser } = context!
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    /*
        const handelSiginClick = async () => {
            try {
                const response = await userSigin(email, password)
                const result = response.data
                if (result.status == 'success') {
                    toast.success("Login Successfully")
                    sessionStorage.setItem(config.KEY_TOKEN, result.data!.token!)
                    sessionStorage.setItem("username",result.data.name)
                    sessionStorage.setItem("role",result.data.role)
                    setUser(result.data)
                }
                else
                    toast.error(result.error)
            } catch (error) {
                console.log(error)
                toast.error("Login failed. Please try again.")
            }
    */


    const handelSiginClick = async () => {
        try {
            const result = await mockSignin(email, password)

            if (result.status === 'success' && result.data) {

                toast.success('Login Successfully')

                sessionStorage.setItem(config.KEY_TOKEN, result.data.token)
                sessionStorage.setItem('username', result.data.name)
                sessionStorage.setItem('role', result.data.role)
                setUser({
                    ...result.data,
                    role: result.data.role === 'ADMIN' ? 'Admin' : 'Manager'
                })
            }
            else {
                toast.error(result.error || 'Invalid credentials')
            }

        } catch (error) {
            console.log(error)
            toast.error('Login failed. Please try again.')
        }
    }
    return (
        <div>
            <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
                <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Welcome Back
                        </h1>
                        <p className="mt-2 text-sm text-gray-500">
                            Sign in to Smart Inventory account
                        </p>
                    </div>

                    {/* Signin Form */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault()
                            handelSiginClick()
                        }}
                        className="space-y-5"
                    >
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-300"
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Signup Link */}
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <a
                            href="/signup"
                            className="font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Sign Up
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}
