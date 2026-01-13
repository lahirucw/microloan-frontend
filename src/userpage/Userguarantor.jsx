import React, { useState } from 'react'
import { AiOutlineProduct } from 'react-icons/ai';
import { useNavigate, Link } from 'react-router-dom';
import UploadFile from '../utils/mediaupload';
import axios from "axios";
import Footer from '../components/Footer';

export default function Userguarantor() {

    const user_id = localStorage.getItem("user_id");
    const [full_name, setfullname] = useState("");
    const [nic, setnic] = useState("");
    const [phonenumber, setphonenumber] = useState("");
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function addguarantor() {
        const token = localStorage.getItem("token");

        if (!full_name || !nic || !phonenumber || !file) {
            alert("Please fill in all required fields and upload NIC image");
            return;
        }

        setIsLoading(true);

        try {
            const imageUrl = await UploadFile(file);

            await axios.post("http://localhost:3000/guarantor", {
                user_id: user_id,
                full_name,
                nic,
                nic_image_url: imageUrl,
                phonenumber,
            });

            alert("Guarantor added successfully");
            navigate("/user");

        } catch (err) {
            console.log(err);
            alert("Error adding guarantor. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="w-full min-h-screen flex justify-center items-center p-6 bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                
                <div className="bg-gradient-to-r from-accent/80 to-accent/100 p-8">
                    <div className="flex items-center gap-3 text-white">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <AiOutlineProduct className="text-3xl" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Add Guarantor</h1>
                            <p className="text-indigo-100 text-sm mt-1">Please fill in the guarantor details</p>
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">
                                Full Name <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text"
                                value={full_name}
                                onChange={(e) => setfullname(e.target.value)}
                                placeholder="Enter full name"
                                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">
                                NIC Number <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text"
                                value={nic}
                                onChange={(e) => setnic(e.target.value)}
                                placeholder="Enter NIC number"
                                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">
                                Phone Number <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text"
                                value={phonenumber}
                                onChange={(e) => setphonenumber(e.target.value)}
                                placeholder="Enter phone number"
                                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200"
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-semibold text-gray-700">
                                NIC Image <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input 
                                    type="file"
                                    id="file-upload"
                                    onChange={(e)=>{ 
                                        setFile(e.target.files[0]);
                                        setFileName(e.target.files[0]?.name || "");
                                    }}
                                    accept="image/*"
                                    className="hidden"
                                />
                                <label 
                                    htmlFor="file-upload"
                                    className="w-full h-32 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-50"
                                >
                                    <span className="text-sm text-gray-600 font-medium">
                                        {fileName || "Click to upload NIC image"}
                                    </span>
                                    <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <Link to="/user" className="flex-1">
                            <button className="w-full h-14 border-2 border-gray-300 rounded-xl text-gray-700">
                                Cancel
                            </button>
                        </Link>

                        <button
                            onClick={addguarantor}
                            disabled={isLoading}
                            className="flex-1 h-14 bg-accent/70 text-white rounded-xl"
                        >
                            {isLoading ? "Adding..." : "Add Guarantor"}
                        </button>
                    </div>
                </div>
            </div>

           
        </div>
    );
}
