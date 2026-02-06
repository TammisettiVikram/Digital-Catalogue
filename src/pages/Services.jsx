import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Services() {
    return (
        <>
            <Header />

            <section className="max-w-6xl mx-auto px-4 py-16">
                <h1 className="text-3xl font-bold">
                    Dealer Support & Enablement
                </h1>

                <p className="mt-4 text-gray-600 max-w-3xl">
                    Our services are designed to help dealers deliver reliable installations,
                    handle customer requirements efficiently, and maintain long-term system
                    performance after deployment.
                </p>

                <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <ServiceCard
                        title="Installation Support"
                        desc="On-site and remote installation assistance for dealer-led projects."
                    />
                    <ServiceCard
                        title="Annual Maintenance"
                        desc="Maintenance plans dealers can offer to commercial and enterprise customers."
                    />
                    <ServiceCard
                        title="24/7 Technical Support"
                        desc="Access to technical guidance for troubleshooting and system optimization."
                    />
                    <ServiceCard
                        title="Warranty Assistance"
                        desc="Structured warranty handling with clear documentation and support flow."
                    />
                    <ServiceCard
                        title="Site Survey"
                        desc="Pre-installation assessment to help dealers propose correct system sizing."
                    />
                    <ServiceCard
                        title="Training Programs"
                        desc="Product, installation, and maintenance training for dealer teams."
                    />
                </div>
            </section>

            <Footer />
        </>
    );
}

function ServiceCard({ title, desc }) {
    return (
        <div
            className="border rounded-lg p-6 bg-white 
                        transition duration-200
                        hover:border-blue-400 hover:shadow-md hover:shadow-blue-200/50"
        >
            <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            <p className="mt-2 text-sm text-gray-600">{desc}</p>
        </div>
    );
}


