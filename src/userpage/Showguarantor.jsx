import React, { useState, useEffect } from 'react';
import { Users, UserCheck, Phone, CreditCard, Plus, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Footer from '../components/Footer';

export default function UserGuarantorsList() {
    const user_id = localStorage.getItem("user_id");
    const [guarantors, setGuarantors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (user_id) {
            fetchGuarantors();
        }
    }, [user_id]);

    async function fetchGuarantors() {
        setIsLoading(true);
        setError("");
        
        try {
            const response = await axios.get(`http://localhost:3000/guarantor/user/${user_id}`);
            
            if (response.data.guarantors) {
                setGuarantors(response.data.guarantors);
            }
        } catch (err) {
            if (err.response?.status === 404) {
                // No guarantors found - this is normal
                setGuarantors([]);
            } else {
                console.error("Error fetching guarantors:", err);
                setError("Error loading guarantors. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    }

    if (isLoading) {
        return (
            <div className="w-full min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-50 to-slate-100">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#56bc6b] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading guarantors...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen p-6 bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="max-w-6xl mx-auto">
                
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
                    <div className="bg-gradient-to-r from-[#56bc6b] to-[#45a85a] p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-white">
                                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                    <Users className="text-2xl w-6 h-6" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">My Guarantors</h1>
                                    <p className="text-green-100 text-sm mt-1">
                                        {guarantors.length} {guarantors.length === 1 ? 'guarantor' : 'guarantors'} registered
                                    </p>
                                </div>
                            </div>
                            
                            <Link to="/add-guarantor">
                                <button className="bg-white text-[#56bc6b] px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-lg">
                                    <Plus className="w-5 h-5" />
                                    Add Guarantor
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <p className="text-red-800 font-medium">{error}</p>
                    </div>
                )}

                {/* Guarantors List */}
                {guarantors.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                        <div className="max-w-md mx-auto">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">No Guarantors Yet</h3>
                            <p className="text-gray-600 mb-6">
                                You haven't added any guarantors. Add a guarantor to apply for loans.
                            </p>
                            <Link to="/add-guarantor">
                                <button className="bg-[#56bc6b] hover:bg-[#45a85a] text-white px-6 py-3 rounded-xl font-semibold transition-colors inline-flex items-center gap-2">
                                    <Plus className="w-5 h-5" />
                                    Add Your First Guarantor
                                </button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {guarantors.map((guarantor) => (
                            <div 
                                key={guarantor.guarantor_id} 
                                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
                            >
                                {/* Card Header */}
                                <div className="bg-gradient-to-r from-[#56bc6b]/10 to-[#45a85a]/10 p-4 border-b border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-[#56bc6b] rounded-full flex items-center justify-center">
                                            <UserCheck className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-800 text-lg">
                                                {guarantor.full_name}
                                            </h3>
                                            <span className="text-xs text-gray-500">Guarantor</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Card Body */}
                                <div className="p-4 space-y-3">
                                    <div className="flex items-start gap-3">
                                        <CreditCard className="w-5 h-5 text-[#56bc6b] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">NIC Number</p>
                                            <p className="text-sm font-semibold text-gray-800">{guarantor.nic}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Phone className="w-5 h-5 text-[#56bc6b] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">Phone Number</p>
                                            <p className="text-sm font-semibold text-gray-800">{guarantor.phonenumber}</p>
                                        </div>
                                    </div>

                                    {guarantor.nic_image_url && (
                                        <div className="pt-3 border-t border-gray-100">
                                            <a 
                                                href={guarantor.nic_image_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-[#56bc6b] hover:underline font-medium flex items-center gap-2"
                                            >
                                                <CreditCard className="w-4 h-4" />
                                                View NIC Image
                                            </a>
                                        </div>
                                    )}
                                </div>

                                {/* Card Footer */}
                                <div className="bg-gray-50 px-4 py-3 text-xs text-gray-500 text-center">
                                    ID: {guarantor.guarantor_id}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

          
        </div>
    );
}