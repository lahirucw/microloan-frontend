import Footer from "./Footer";
import { Link, useNavigate } from 'react-router-dom';

export function HowToRepay() {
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

            <div className="max-w-6xl mx-auto px-6 py-20">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">How to Repay</h1>
                <p className="text-gray-600 mb-12 max-w-2xl">
                    Manage and repay your loans easily with full transparency.
                </p>

                <div className="space-y-6">
                    {[
                        "Go to your dashboard",
                        "View repayment schedule",
                        "Make payments securely",
                        "Track payment history",
                        "Get instant confirmations"
                    ].map((item, index) => (
                        <div key={index} className="flex items-center gap-6 bg-gray-50 p-6 rounded-xl">
                            <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-semibold">
                                {index + 1}
                            </div>
                            <p className="text-gray-700">{item}</p>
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
