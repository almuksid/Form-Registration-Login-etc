# 1. Registration Form - style Tailwind css
```jsx
import { useState } from "react"


const RegistrationForm = () => {
    const [employees, setEmployees] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
    })
    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setEmployees((previous) => (
            {...previous, [name]: value} ));
    }
    const submitRegHandler = (event) => {
        event.preventDefault()
        console.log(employees)
    }
    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
                <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        Registration Form
                    </h2>
                    <p>You need to fill this form for create an account</p>

                    <form className="space-y-5" onSubmit={submitRegHandler}>
                        {/* First Name */}
                        <div>
                            <label
                                htmlFor="firstName"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                First Name
                            </label>
                            <input
                                value={employees.firstName}
                                onChange={handleInputChange}
                                type="text"
                                id="firstName"
                                name="firstName"
                                placeholder="Enter your first name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Last Name */}
                        <div>
                            <label
                                htmlFor="lastName"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Last Name
                            </label>
                            <input
                                value={employees.lastName}
                                onChange={handleInputChange}
                                type="text"
                                id="lastName"
                                name="lastName"
                                placeholder="Enter your last name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Email Address
                            </label>
                            <input
                                value={employees.email}
                                onChange={handleInputChange}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Password
                            </label>
                            <input
                                value={employees.password}
                                onChange={handleInputChange}
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Phone Number */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Phone Number
                            </label>
                            <input
                                value={employees.phone}
                                onChange={handleInputChange}
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="Enter your phone number"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold transition duration-300"
                        >
                            Register
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default RegistrationForm

```

# 2. Login Form - style Tailwind css

```jsx
import { useState } from "react"

const Login = () => {
    const [empLogin, setEmpLogin] = useState({
        email: "",
        password: ""
    }) 
    const submitHandler = (e) => {
        e.preventDefault()
        console.log(empLogin)
    }
    const loginHandler = (e) => {
        const { name, value } = e.target
        setEmpLogin((previusData) => (
            { ...previusData, [name]: value }
        ))
    }

    return (
        <div>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        Login
                    </h2>

                    <form onSubmit={submitHandler}>

                        <div className="mb-5">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                value={empLogin.email}
                                onChange={loginHandler}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>


                        <div className="mb-6">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                value={empLogin.password}
                                onChange={loginHandler}
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>


                        <div className="flex items-center justify-between mb-6">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-600">Remember Me</span>
                            </label>

                            <a href="#" className="text-sm text-blue-600 hover:underline">
                                Forgot Password?
                            </a>
                        </div>


                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                        >
                            Login
                        </button>


                        <p className="text-center text-sm text-gray-600 mt-6">
                            Don't have an account?
                            <a href="#" className="text-blue-600 font-medium hover:underline">
                                Sign Up
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login

```

# 2.1. Login Form - style tailwind css

```jsx
import { useState } from "react"

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submitHandler = (e) => {
        e.preventDefault();
    }

    return (
        <div>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        Login
                    </h2>

                    <form onSubmit={submitHandler}>

                        <div className="mb-5">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div className="mb-6">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>


                        <div className="flex items-center justify-between mb-6">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-600">Remember Me</span>
                            </label>

                            <a href="#" className="text-sm text-blue-600 hover:underline">
                                Forgot Password?
                            </a>
                        </div>


                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                        >
                            Login
                        </button>


                        <p className="text-center text-sm text-gray-600 mt-6">
                            Don't have an account?
                            <a href="#" className="text-blue-600 font-medium hover:underline">
                                Sign Up
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
```
# 3. Contact Form -stule tailwind css
```jsx
import { useState } from "react"



const Contact = () => {
    const [contact, setContact] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""

    })
const handleContactChanger = (e) => {
    const {name, value} = e.target;
    setContact((perviousData) =>(
        {...perviousData, [name]: value}
    ))
    
}

const submitHandler = (e) => {
    e.preventDefault();
    console.log(contact)

}
    return (
        <>
            <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        Contact Us
                    </h2>

                    <p className="text-center text-gray-500 mb-8">
                        We'd love to hear from you. Fill out the form below.
                    </p>

                    <form onSubmit={submitHandler}>
                        {/* Full Name */}
                        <div className="mb-5">
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Full Name
                            </label>

                            <input
                                value={contact.name}
                                onChange={handleContactChanger}
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your full name"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-5">
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Email Address
                            </label>

                            <input
                                value={contact.email}
                                onChange={handleContactChanger}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Phone */}
                        <div className="mb-5">
                            <label
                                htmlFor="phone"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Phone Number
                            </label>

                            <input
                                value={contact.phone}
                                onChange={handleContactChanger}
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="Enter your phone number"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Subject */}
                        <div className="mb-5">
                            <label
                                htmlFor="subject"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Subject
                            </label>

                            <input
                                value={contact.subject}
                                onChange={handleContactChanger}
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="Enter subject"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Message */}
                        <div className="mb-6">
                            <label
                                htmlFor="message"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Message
                            </label>

                            <textarea
                                value={contact.message}
                                onChange={handleContactChanger}
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Write your message..."
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Contact

```