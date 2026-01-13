import Footer from "./Footer";
import { Link, useNavigate } from 'react-router-dom';

export function AboutUs() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white">

            {/* Navbar */}
            <div className="w-full h-[80px] bg-white shadow-sm flex items-center justify-between px-6">
                <div className="flex items-center gap-8">
                    <img
                        src="/logo.png"
                        alt="logo"
                        className="h-12 w-auto object-contain cursor-pointer"
                        onClick={() => navigate("/")}
                    />
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                        <Link to="/how-to-borrow" className="hover:text-accent transition">How to Borrow</Link>
                        <Link to="/how-to-repay" className="hover:text-accent transition">How to Repay</Link>
                        <Link to="/faq" className="hover:text-accent transition">FAQ</Link>
                        <Link to="/about" className="hover:text-accent transition">About Us</Link>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-20">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
                <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">
                    MicroLoan is a modern digital micro-finance platform built to provide
                    fast, transparent and secure financial support. Our goal is to empower
                    individuals and small businesses with simple access to funding.
                </p>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {["Trusted Platform","Fast Approvals","Secure Payments"].map((item, index) => (
                        <div key={index} className="bg-gray-50 p-6 rounded-xl text-center">
                            <h3 className="font-semibold text-gray-800">{item}</h3>
                        </div>
                    ))}
                </div>

                {/* Back Button */}
                <div className="mt-12">
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-accent text-white px-6 py-2 rounded-xl hover:bg-accent/80 transition"
                    >
                        &larr; Back
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    );
}