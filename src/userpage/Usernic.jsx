import React, { useState, useEffect } from 'react'
import { AiOutlineProduct } from 'react-icons/ai';
import { useNavigate, Link } from 'react-router-dom';
import UploadFile from '../utils/mediaupload';
import axios from "axios";
import { CheckCircle, AlertCircle } from 'lucide-react';
import Footer from '../components/Footer';

export default function UserNicInformation() {
    const user_id = localStorage.getItem("user_id");
    const [nic, setNic] = useState("");
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [hasNicInfo, setHasNicInfo] = useState(false);
    const [existingNicData, setExistingNicData] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        checkExistingNicInfo();
    }, [user_id]);

    async function checkExistingNicInfo() {
        if (!user_id) return;
        
        setIsFetching(true);
        try {
            const response = await axios.get(`http://localhost:3000/nic/${user_id}`);
            
            if (response.data.nic_info) {
                setHasNicInfo(true);
                setExistingNicData(response.data.nic_info);
                setNic(response.data.nic_info.nic);
                setFileName(response.data.nic_info.nic_image_url ? "NIC image uploaded" : "");
            }
        } catch (err) {
            if (err.response?.status === 404) {
                // No NIC info exists yet - this is normal for new users
                setHasNicInfo(false);
            } else {
                console.error("Error fetching NIC info:", err);
            }
        } finally {
            setIsFetching(false);
        }
    }

    async function addNicInformation() {
        setError("");
        setSuccess("");

        if (!nic || !file) {
            setError("Please fill in all required fields and upload NIC image");
            return;
        }

        setIsLoading(true);

        try {
            const imageUrl = await UploadFile(file);

            await axios.post("http://localhost:3000/nic", {
                user_id: user_id,
                nic,
                nic_image_url: imageUrl,
            });

            setSuccess("NIC information added successfully!");
            
            // Navigate after showing success message
            setTimeout(() => {
                navigate("/user");
            }, 1500);

        } catch (err) {
            console.error(err);
            if (err.response?.status === 409) {
                setError("NIC information already exists for this user");
            } else {
                setError("Error adding NIC information. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    }

    if (isFetching) {
        return (
            <div className="w-full min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-50 to-slate-100">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#56bc6b] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen flex justify-center items-center p-6 bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-[#56bc6b] to-[#45a85a] p-8">
                    <div className="flex items-center gap-3 text-white">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <AiOutlineProduct className="text-3xl" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">
                                {hasNicInfo ? "NIC Information" : "Add NIC Information"}
                            </h1>
                            <p className="text-green-100 text-sm mt-1">
                                {hasNicInfo ? "Your NIC details are already registered" : "Please fill in your NIC details"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    {/* Alert Messages */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                            <p className="text-red-800 font-medium">{error}</p>
                        </div>
                    )}
                    
                    {success && (
                        <div className="mb-6 p-4 bg-green-50 border-l-4 border-[#56bc6b] rounded-r-lg flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-[#56bc6b] flex-shrink-0 mt-0.5" />
                            <p className="text-green-800 font-medium">{success}</p>
                        </div>
                    )}

                    {/* Already Registered Notice */}
                    {hasNicInfo && (
                        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                            <p className="text-blue-800 font-medium">
                                ✓ NIC information is already registered and cannot be modified
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* User Name (Read-only if exists) */}
                        {hasNicInfo && existingNicData?.name && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">
                                    Full Name
                                </label>
                                <input 
                                    type="text"
                                    value={existingNicData.name}
                                    disabled
                                    className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-gray-50 text-gray-600 cursor-not-allowed"
                                />
                            </div>
                        )}

                        {/* Email (Read-only if exists) */}
                        {hasNicInfo && existingNicData?.email && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">
                                    Email
                                </label>
                                <input 
                                    type="text"
                                    value={existingNicData.email}
                                    disabled
                                    className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-gray-50 text-gray-600 cursor-not-allowed"
                                />
                            </div>
                        )}

                        {/* NIC Number */}
                        <div className={`space-y-2 ${hasNicInfo ? 'md:col-span-2' : ''}`}>
                            <label className="text-sm font-semibold text-gray-700">
                                NIC Number {!hasNicInfo && <span className="text-red-500">*</span>}
                            </label>
                            <input 
                                type="text"
                                value={nic}
                                onChange={(e) => !hasNicInfo && setNic(e.target.value)}
                                placeholder={hasNicInfo ? "" : "Enter NIC number"}
                                disabled={hasNicInfo}
                                className={`w-full h-12 px-4 rounded-xl border-2 ${
                                    hasNicInfo 
                                        ? 'border-gray-200 bg-gray-50 text-gray-600 cursor-not-allowed' 
                                        : 'border-gray-200 focus:border-[#56bc6b] focus:outline-none'
                                }`}
                            />
                        </div>

                        {/* NIC Image */}
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-semibold text-gray-700">
                                NIC Image {!hasNicInfo && <span className="text-red-500">*</span>}
                            </label>
                            {hasNicInfo ? (
                                <div className="w-full h-32 flex flex-col items-center justify-center border-2 border-gray-200 rounded-xl bg-gray-50">
                                    <CheckCircle className="w-8 h-8 text-[#56bc6b] mb-2" />
                                    <span className="text-sm text-gray-600 font-medium">
                                        NIC Image Uploaded
                                    </span>
                                    {existingNicData?.nic_image_url && (
                                        <a 
                                            href={existingNicData.nic_image_url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-xs text-[#56bc6b] hover:underline mt-2"
                                        >
                                            View Image
                                        </a>
                                    )}
                                </div>
                            ) : (
                                <div className="relative">
                                    <input 
                                        type="file"
                                        id="file-upload"
                                        onChange={(e) => { 
                                            setFile(e.target.files[0]);
                                            setFileName(e.target.files[0]?.name || "");
                                        }}
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <label 
                                        htmlFor="file-upload"
                                        className="w-full h-32 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#56bc6b] hover:bg-green-50 transition-colors"
                                    >
                                        <span className="text-sm text-gray-600 font-medium">
                                            {fileName || "Click to upload NIC image"}
                                        </span>
                                        <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</span>
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-8">
                        <Link to="/user" className="flex-1">
                            <button className="w-full h-14 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition-colors">
                                {hasNicInfo ? "Back" : "Cancel"}
                            </button>
                        </Link>

                        {!hasNicInfo && (
                            <button
                                onClick={addNicInformation}
                                disabled={isLoading}
                                className="flex-1 h-14 bg-[#56bc6b] hover:bg-[#45a85a] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Adding...
                                    </span>
                                ) : (
                                    "Add NIC Information"
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>

         
        </div>
    );
}