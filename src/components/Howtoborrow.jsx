import Footer from "./Footer";
import { Link, useNavigate } from 'react-router-dom';

export function HowToBorrow() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">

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
                <h1 className="text-4xl font-bold text-gray-900 mb-4">How to Borrow</h1>
                <p className="text-gray-600 mb-12 max-w-2xl">
                    Follow these simple steps to apply and receive your micro loan quickly
                    and securely.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {["Create an account and verify your identity","Complete your profile with required details","Submit your loan request","Wait for admin verification","Receive funds to your bank"].map((step, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
                            <span className="text-accent font-bold text-xl">0{index + 1}</span>
                            <p className="mt-3 text-gray-700">{step}</p>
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