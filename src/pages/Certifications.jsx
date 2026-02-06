import {
    ShieldCheckIcon,
    ClipboardDocumentCheckIcon,
    UsersIcon,
    BeakerIcon,
    TrophyIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Certifications() {
    return (
        <>
            <Header />

            <section className="max-w-6xl mx-auto px-4 py-16">
                <h1 className="text-3xl font-bold">
                    Dealer Certificates & Compliance
                </h1>

                <p className="mt-4 text-gray-600 max-w-3xl">
                    Our certifications ensure that dealers can confidently offer products
                    that meet required safety, quality, and regulatory standards.
                </p>

                <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <CertCard
                        icon={<ShieldCheckIcon className="w-8 h-8 text-emerald-600" />}
                        title="ISO 9001:2015"
                        desc="Ensures consistent manufacturing processes and quality control."
                    />
                    <CertCard
                        icon={<ClipboardDocumentCheckIcon className="w-8 h-8 text-emerald-600" />}
                        title="BIS Certification"
                        desc="Confirms compliance with Indian electrical and safety standards."
                    />
                    <CertCard
                        icon={<UsersIcon className="w-8 h-8 text-emerald-600" />}
                        title="Authorized Dealer Network"
                        desc="Verified dealer ecosystem with standardized product documentation."
                    />
                    <CertCard
                        icon={<BeakerIcon className="w-8 h-8 text-emerald-600" />}
                        title="Quality Assurance Program"
                        desc="Multiple testing checkpoints before product dispatch."
                    />
                    <CertCard
                        icon={<TrophyIcon className="w-8 h-8 text-emerald-600" />}
                        title="Industry Recognition"
                        desc="Awards reflecting manufacturing and service reliability."
                    />
                    <CertCard
                        icon={<ClockIcon className="w-8 h-8 text-emerald-600" />}
                        title="Years of Operational Experience"
                        desc="Long-term performance data across multiple deployment environments."
                    />
                </div>
            </section>

            <Footer />
        </>
    );
}

function CertCard({ icon, image, title, desc }) {
    return (
        <div
            className="rounded-xl p-6 bg-gradient-to-br from-gray-50 to-white 
                        shadow-md border border-gray-100
                        transition duration-200 hover:bg-emerald-50 hover:shadow-lg"
        >
            {/* Thumbnail or Icon */}
            <div className="mb-4">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-32 object-cover rounded-lg"
                    />
                ) : (
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-emerald-100">
                        {icon}
                    </div>
                )}
            </div>

            <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">{desc}</p>
        </div>
    );
}
