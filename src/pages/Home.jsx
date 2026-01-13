import { FaLock } from "react-icons/fa";
import { FcApproval } from "react-icons/fc";
import { GrMoney } from "react-icons/gr";
import { MdCreditCard } from "react-icons/md";
import { TbReport } from "react-icons/tb";
import { HowToRepay } from "../components/Howtorepay";

import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen">

      {/* HEADER (UPDATED ONLY) */}
      <div className="w-full h-[100px] flex items-center justify-between px-[40px] border-b border-gray-200">

        {/* Logo + Links */}
        <div className="flex items-center gap-10">
          <img
            src="logo.png"
            alt="logo"
            className="w-[150px] h-[80px] ml-14 cursor-pointer"
            onClick={() => navigate("/")}
          />

          <div className="hidden md:flex items-center gap-6 text-[16px] font-medium text-secondary">
            <Link to="/how-to-borrow" className="hover:text-accent transition">
              How to Borrow
            </Link>
            <Link to="/how-to-repay" className="hover:text-accent transition">
              How to Repay
            </Link>
            <Link to="/faq" className="hover:text-accent transition">
              FAQ
            </Link>
            <Link to="/about" className="hover:text-accent transition">
              About Us
            </Link>
          </div>
        </div>

        {/* Buttons */}
        <div className="h-full flex items-center gap-4 mr-8">
          <button
            className="text-[18px] px-5 py-2 rounded-xl border-2 border-accent text-accent hover:bg-accent hover:text-primary transition"
            onClick={() => navigate("/login")}
          >
            Sign in
          </button>

          <button
            className="text-[18px] px-5 py-2 rounded-xl bg-accent text-primary hover:opacity-90 transition"
            onClick={() => navigate("/register")}
          >
            Join
          </button>
        </div>
      </div>
      {/* HEADER END */}

      <div className="w-full h-[calc(100%-100px)] flex flex-col">
        <div className="w-full h-[200vh] overflow-hidden">
          <video autoPlay loop muted playsInline>
            <source src="/bg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="w-full absolute top-[12.5vh] h-[60.1vh] bg-black/50 p-[100px]">
          <h1 className="m-[25px] text-[6vh] text-primary">
            Quick &<br />Accessible micro loan
          </h1>
        </div>

        <div className="w-full h-full flex items-center gap-[20px] pt-[20px] justify-around overflow-x-scroll scrollbar-hide">
          <div className="w-[200px] h-[170px] flex flex-col items-center justify-center border-2 shadow-2xl border-accent text-[20px] p-2.5 font-bold gap-2 text-center">
            <MdCreditCard />
            <h1>Easy Loan Applications</h1>
          </div>

          <div className="w-[200px] h-[170px] flex flex-col items-center justify-center border-2 shadow-2xl border-accent text-[20px] p-2.5 font-bold gap-2 text-center">
            <FcApproval />
            <h1>Loan Approval & Management</h1>
          </div>

          <div className="w-[200px] h-[170px] flex flex-col items-center justify-center border-2 shadow-2xl border-accent text-[20px] p-2.5 font-bold gap-2 text-center">
            <GrMoney />
            <h1>Repayment Tracking</h1>
          </div>

          <div className="w-[200px] h-[170px] flex flex-col items-center justify-center border-2 shadow-2xl border-accent text-[20px] p-2.5 font-bold gap-2 text-center">
            <TbReport />
            <h1>Daily & Monthly Reports</h1>
          </div>

          <div className="w-[200px] h-[170px] flex flex-col items-center justify-center border-2 shadow-2xl border-accent text-[20px] p-2.5 font-bold gap-2 text-center">
            <FaLock />
            <h1>Secure & Reliable</h1>
          </div>
        </div>
      </div>
      <div className="w-full h-[27px]"></div>
      

      <Footer />
    </div>
  );
}
