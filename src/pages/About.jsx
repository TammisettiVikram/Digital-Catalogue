import Header from "../components/Header";
import Footer from "../components/Footer";

export default function About() {
    return (
        <>
            <Header />

            <section className="max-w-6xl mx-auto px-4 py-16">
                <h1 className="text-3xl font-bold">
                    Built to Support Long-Term Dealer Partnerships
                </h1>

                <p className="mt-4 text-gray-600 max-w-3xl">
                    We manufacture and supply power and energy equipment designed for
                    consistent performance, easy installation, and long-term reliability.
                    Our focus is to help dealers confidently recommend, deploy, and support
                    power solutions across residential, commercial, and industrial use cases.
                </p>

                <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="border rounded-lg p-4 transition duration-200 transform hover:scale-105 hover:shadow-xl hover:border-emerald-500 hover:ring-2 hover:ring-emerald-200">
                        <p className="text-2xl font-bold text-emerald-600">15+</p>
                        <p className="text-sm text-gray-600">
                            Years of manufacturing & field experience
                        </p>
                    </div>

                    <div className="border rounded-lg p-4 transition duration-200 transform hover:scale-105 hover:shadow-xl hover:border-emerald-500 hover:ring-2 hover:ring-emerald-200">
                        <p className="text-2xl font-bold text-emerald-600">500+</p>
                        <p className="text-sm text-gray-600">
                            Active dealer partners nationwide
                        </p>
                    </div>

                    <div className="border rounded-lg p-4 transition duration-200 transform hover:scale-105 hover:shadow-xl hover:border-emerald-500 hover:ring-2 hover:ring-emerald-200">
                        <p className="text-2xl font-bold text-emerald-600">50+</p>
                        <p className="text-sm text-gray-600">
                            Standardized products across categories
                        </p>
                    </div>

                    <div className="border rounded-lg p-4 transition duration-200 transform hover:scale-105 hover:shadow-xl hover:border-emerald-500 hover:ring-2 hover:ring-emerald-200">
                        <p className="text-2xl font-bold text-emerald-600">Pan-India</p>
                        <p className="text-sm text-gray-600">
                            Service & support coverage
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
