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
