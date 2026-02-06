import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="font-bold text-lg text-emerald-600">
                    VoltEdge Energy
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-6 text-sm font-medium">
                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/certifications">Dealer Certificates</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact Us</Link>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/contact"
                        className="bg-emerald-600 text-white px-3 py-1.5 rounded text-sm"
                    >
                        Dealer Enquiry
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden text-2xl"
                        aria-label="Toggle menu"
                    >
                        ☰
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-white border-t">
                    <nav className="flex flex-col px-4 py-3 text-sm font-medium">
                        <Link onClick={() => setOpen(false)} to="/" className="py-2">
                            Home
                        </Link>
                        <Link onClick={() => setOpen(false)} to="/about" className="py-2">
                            About Us
                        </Link>
                        <Link onClick={() => setOpen(false)} to="/products" className="py-2">
                            Products
                        </Link>
                        <Link
                            onClick={() => setOpen(false)}
                            to="/certifications"
                            className="py-2"
                        >
                            Dealer Certificates
                        </Link>
                        <Link onClick={() => setOpen(false)} to="/services" className="py-2">
                            Services
                        </Link>
                        <Link onClick={() => setOpen(false)} to="/contact" className="py-2">
                            Contact Us
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
