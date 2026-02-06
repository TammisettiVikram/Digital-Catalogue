import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
    return (
        <>
            <Header />

            <section className="max-w-6xl mx-auto px-4 py-16">
                <h1 className="text-3xl font-bold text-gray-900">
                    Dealer & Product Enquiries
                </h1>

                <p className="mt-4 text-gray-600 max-w-3xl">
                    Contact us for dealer onboarding, product specifications,
                    documentation requests, or technical assistance.
                </p>

                <div className="mt-10 grid md:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <div className="rounded-xl p-8 bg-gradient-to-br from-blue-50 to-white shadow-md border border-blue-100">
                        <h3 className="font-semibold text-lg text-gray-800">Contact Information</h3>

                        <ul className="mt-6 space-y-6 text-sm">
                            <li className="flex items-center gap-4 hover:bg-blue-50 rounded-lg p-2 transition">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl">
                                    📞
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Phone</p>
                                    <p className="text-gray-600">+91-XXXXXXXXXX</p>
                                </div>
                            </li>

                            <li className="flex items-center gap-4 hover:bg-blue-50 rounded-lg p-2 transition">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl">
                                    ✉️
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Email</p>
                                    <p className="text-gray-600">info@example.com</p>
                                </div>
                            </li>

                            <li className="flex items-center gap-4 hover:bg-blue-50 rounded-lg p-2 transition">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl">
                                    ⏰
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Business Hours</p>
                                    <p className="text-gray-600">Mon–Sat, 9:00 AM – 7:00 PM</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Styled Form */}
                    <div className="border rounded-xl p-8 bg-white shadow-md">
                        <h3 className="font-semibold text-lg text-gray-800">Submit an Enquiry</h3>
                        <form className="mt-6 space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 p-3 text-sm shadow-sm"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 p-3 text-sm shadow-sm"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Your Enquiry
                                </label>
                                <textarea
                                    rows="4"
                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 p-3 text-sm shadow-sm"
                                    placeholder="Describe your enquiry or requirements"
                                />
                            </div>

                            <button
                                type="button"
                                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm"
                            >
                                Submit Enquiry
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
