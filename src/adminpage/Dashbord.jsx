import React, { useState, useEffect } from 'react';
import { DollarSign, XCircle, CheckCircle, UserCircle, Shield, User, TrendingUp, Activity } from 'lucide-react';

export default function Dashboard() {
    const [guarantors, setGuarantors] = useState([]);
    const [loans, setLoans] = useState([]);
    const [users, setUsers] = useState([]);
    const [nicInfo, setNicInfo] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [guarantorsRes, loansRes, usersRes, nicRes] = await Promise.all([
                    fetch("http://localhost:3000/guarantor").then(r => r.json()),
                    fetch("http://localhost:3000/loan/all").then(r => r.json()),
                    fetch("http://localhost:3000/user").then(r => r.json()),
                    fetch("http://localhost:3000/nic/").then(r => r.json())
                ]);

                setGuarantors(guarantorsRes.guarantors || []);
                setLoans(loansRes.loan || []);
                setUsers(usersRes.users || []);
                setNicInfo(nicRes.nic_info || []);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'LKR',
            minimumFractionDigits: 2
        }).format(amount).replace('LKR', 'Rs');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    <p className="mt-4 text-slate-600 font-medium">Loading Dashboard...</p>
                </div>
            </div>
        );
    }

    const StatCard = ({ title, value, icon: Icon, color, bgColor, trend }) => (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-slate-100">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-slate-600 text-sm font-medium mb-1">{title}</p>
                    <p className={`text-3xl font-bold ${color} mb-2`}>{value}</p>
                    {trend && (
                        <div className="flex items-center gap-1 text-xs text-green-600">
                            <TrendingUp size={14} />
                            <span>{trend}</span>
                        </div>
                    )}
                </div>
                <div className={`${bgColor} p-3 rounded-lg`}>
                    <Icon className={color} size={24} />
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">Dashboard Overview</h1>
                    <p className="text-slate-600 flex items-center gap-2">
                        <Activity size={16} />
                        Real-time analytics and insights
                    </p>
                </div>

                {/* Guarantors Section */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Shield size={24} className="text-indigo-600" />
                        Guarantors Overview
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Guarantors"
                            value={guarantors.length}
                            icon={Shield}
                            color="text-slate-800"
                            bgColor="bg-slate-100"
                        />
                        <StatCard
                            title="Verified"
                            value={guarantors.filter(g => g.is_verified === 1).length}
                            icon={CheckCircle}
                            color="text-green-600"
                            bgColor="bg-green-50"
                            trend="+12% this month"
                        />
                        <StatCard
                            title="Pending Verification"
                            value={guarantors.filter(g => g.is_verified === 0).length}
                            icon={XCircle}
                            color="text-amber-600"
                            bgColor="bg-amber-50"
                        />
                    </div>
                </div>

                {/* Loans Section */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <DollarSign size={24} className="text-indigo-600" />
                        Loans Management
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard
                            title="Total Loans"
                            value={loans.length}
                            icon={DollarSign}
                            color="text-slate-800"
                            bgColor="bg-slate-100"
                        />
                        <StatCard
                            title="Pending Approval"
                            value={loans.filter(l => l.is_approved === 0).length}
                            icon={XCircle}
                            color="text-amber-600"
                            bgColor="bg-amber-50"
                        />
                        <StatCard
                            title="Active Loans"
                            value={loans.filter(l => l.is_approved === 1 && l.is_settled === 0).length}
                            icon={CheckCircle}
                            color="text-green-600"
                            bgColor="bg-green-50"
                            trend="+8% growth"
                        />
                        <StatCard
                            title="Total Amount"
                            value={formatCurrency(loans.reduce((sum, l) => sum + parseFloat(l.loan_amount || 0), 0))}
                            icon={TrendingUp}
                            color="text-blue-600"
                            bgColor="bg-blue-50"
                        />
                    </div>
                </div>

                {/* Users Section */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <UserCircle size={24} className="text-indigo-600" />
                        User Statistics
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard
                            title="Total Users"
                            value={users.length}
                            icon={UserCircle}
                            color="text-slate-800"
                            bgColor="bg-slate-100"
                        />
                        <StatCard
                            title="Admin Users"
                            value={users.filter(u => u.role === 'admin').length}
                            icon={Shield}
                            color="text-purple-600"
                            bgColor="bg-purple-50"
                        />
                        <StatCard
                            title="Regular Users"
                            value={users.filter(u => u.role === 'user').length}
                            icon={User}
                            color="text-blue-600"
                            bgColor="bg-blue-50"
                            trend="+15% new users"
                        />
                        <StatCard
                            title="NIC Verified"
                            value={nicInfo.length}
                            icon={CheckCircle}
                            color="text-green-600"
                            bgColor="bg-green-50"
                        />
                    </div>
                </div>

                {/* Quick Stats Summary */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl shadow-lg p-8 text-white">
                    <h3 className="text-2xl font-bold mb-6">Quick Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                            <p className="text-indigo-100 text-sm mb-1">Verification Rate</p>
                            <p className="text-3xl font-bold">
                                {guarantors.length > 0 
                                    ? Math.round((guarantors.filter(g => g.is_verified === 1).length / guarantors.length) * 100)
                                    : 0}%
                            </p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                            <p className="text-indigo-100 text-sm mb-1">Loan Approval Rate</p>
                            <p className="text-3xl font-bold">
                                {loans.length > 0 
                                    ? Math.round((loans.filter(l => l.is_approved === 1).length / loans.length) * 100)
                                    : 0}%
                            </p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                            <p className="text-indigo-100 text-sm mb-1">Average Loan</p>
                            <p className="text-3xl font-bold">
                                {loans.length > 0 
                                    ? formatCurrency(loans.reduce((sum, l) => sum + parseFloat(l.loan_amount || 0), 0) / loans.length)
                                    : 'Rs 0.00'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}