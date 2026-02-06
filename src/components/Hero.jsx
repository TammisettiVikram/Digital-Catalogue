import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section className="bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-4xl font-bold leading-tight">
                        Industrial Power & Energy Solutions
                    </h1>
                    <p className="mt-4 text-gray-600">
                        Reliable inverters, UPS systems, batteries and solar solutions
                        built for dealers and system integrators.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4">
                        {/* Browse Products navigates to /products */}
                        <Link
                            to="/products"
                            className="bg-emerald-600 text-white px-6 py-3 rounded-md font-medium text-center hover:bg-emerald-700 transition"
                        >
                            Browse Products
                        </Link>

                        {/* Become a Dealer navigates to /contact (or a dedicated dealer page if you have one) */}
                        <Link
                            to="/contact"
                            className="text-emerald-700 font-medium flex items-center gap-1 hover:text-emerald-800 transition"
                        >
                            Become a Dealer →
                        </Link>
                    </div>
                </div>

                <div className="bg-gray-100 rounded-xl p-6 grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">✔</span>
                        <span>Inverters up to 50kVA</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">✔</span>
                        <span>Industrial UPS Systems</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">✔</span>
                        <span>Solar & Energy Storage</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">✔</span>
                        <span>Dealer Support Nationwide</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
