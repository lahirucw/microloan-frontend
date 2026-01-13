import Footer from "./Footer";
import { Link, useNavigate } from 'react-router-dom';

export function FAQ() {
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

            <div className="max-w-5xl mx-auto px-6 py-20">
                <h1 className="text-4xl font-bold text-gray-900 mb-10">Frequently Asked Questions</h1>

                <div className="space-y-6">
                    {[
                        {q:"Who can apply for a loan?",a:"Any registered user meeting the eligibility criteria."},
                        {q:"How long does approval take?",a:"Typically 24–48 hours after verification."},
                        {q:"Is my information secure?",a:"Yes, we use encrypted and secure systems."}
                    ].map((faq, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                            <h3 className="font-semibold text-gray-800">{faq.q}</h3>
                            <p className="mt-2 text-gray-600">{faq.a}</p>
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