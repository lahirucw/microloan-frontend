import React, { useState, useEffect } from 'react'
import { DollarSign, Calendar, CheckCircle, Clock, User, AlertCircle } from 'lucide-react'
import axios from 'axios'
import Footer from '../components/Footer'

export default function Userdash() {
    const [loans, setLoans] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        // Uncomment for real API call
        const user_id = localStorage.getItem("user_id")
        axios.get(`http://localhost:3000/loan/user/${user_id}`)
            .then((res) => {
                setLoans(res.data.loan)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    const formatCurrency = (amount) => {
        return `Rs. ${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }

    const getStatusBadge = (loan) => {
        if (loan.is_settled === 1) {
            return {
                text: 'Settled',
                color: 'bg-blue-100 text-blue-700 border-blue-200',
                icon: <CheckCircle size={14} />
            }
        }
        if (loan.is_approved === 1) {
            return {
                text: 'Active',
                color: 'bg-green-100 text-green-700 border-green-200',
                icon: <CheckCircle size={14} />
            }
        }
        return {
            text: 'Pending Approval',
            color: 'bg-amber-100 text-amber-700 border-amber-200',
            icon: <Clock size={14} />
        }
    }

    const totalAmount = loans.reduce((sum, l) => sum + parseFloat(l.loan_amount), 0)
    const activeLoans = loans.filter(l => l.is_approved === 1 && l.is_settled === 0).length
    const pendingLoans = loans.filter(l => l.is_approved === 0).length

    return (
        <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='mb-8'>
                    <h1 className='text-4xl font-bold text-slate-800 mb-2'>My Loans</h1>
                    <p className='text-slate-600'>Track and manage your loan applications</p>
                </div>

                {/* Stats Overview */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
                    <div className='bg-white rounded-2xl shadow-sm p-6 border border-slate-200'>
                        <div className='flex items-center justify-between mb-3'>
                            <div className='p-3 bg-blue-100 rounded-xl'>
                                <DollarSign className='text-blue-600' size={24} />
                            </div>
                            <span className='text-sm font-medium text-slate-500'>Total Borrowed</span>
                        </div>
                        <p className='text-3xl font-bold text-slate-800'>{formatCurrency(totalAmount)}</p>
                    </div>

                    <div className='bg-white rounded-2xl shadow-sm p-6 border border-slate-200'>
                        <div className='flex items-center justify-between mb-3'>
                            <div className='p-3 bg-green-100 rounded-xl'>
                                <CheckCircle className='text-green-600' size={24} />
                            </div>
                            <span className='text-sm font-medium text-slate-500'>Active Loans</span>
                        </div>
                        <p className='text-3xl font-bold text-slate-800'>{activeLoans}</p>
                    </div>

                    <div className='bg-white rounded-2xl shadow-sm p-6 border border-slate-200'>
                        <div className='flex items-center justify-between mb-3'>
                            <div className='p-3 bg-amber-100 rounded-xl'>
                                <Clock className='text-amber-600' size={24} />
                            </div>
                            <span className='text-sm font-medium text-slate-500'>Pending</span>
                        </div>
                        <p className='text-3xl font-bold text-slate-800'>{pendingLoans}</p>
                    </div>
                </div>

                {/* Loans List */}
                {loading ? (
                    <div className='flex items-center justify-center py-20'>
                        <div className='animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600'></div>
                    </div>
                ) : loans.length === 0 ? (
                    <div className='bg-white rounded-2xl shadow-sm p-12 text-center border border-slate-200'>
                        <AlertCircle className='mx-auto mb-4 text-slate-400' size={48} />
                        <h3 className='text-xl font-semibold text-slate-700 mb-2'>No Loans Yet</h3>
                        <p className='text-slate-500'>You haven't applied for any loans</p>
                    </div>
                ) : (
                    <div className='space-y-4'>
                        {loans.map((loan) => {
                            const status = getStatusBadge(loan)
                            return (
                                <div key={loan.loan_id} className='bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-200 overflow-hidden'>
                                    <div className='p-6'>
                                        <div className='flex items-start justify-between mb-4'>
                                            <div>
                                                <div className='flex items-center gap-3 mb-2'>
                                                    <h3 className='text-2xl font-bold text-slate-800'>
                                                        {formatCurrency(loan.loan_amount)}
                                                    </h3>
                                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.color}`}>
                                                        {status.icon}
                                                        {status.text}
                                                    </span>
                                                </div>
                                                <p className='text-sm text-slate-500'>Loan ID: #{loan.loan_id}</p>
                                            </div>
                                        </div>

                                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                                            <div className='flex items-start gap-3'>
                                                <div className='p-2 bg-slate-100 rounded-lg mt-1'>
                                                    <Calendar className='text-slate-600' size={18} />
                                                </div>
                                                <div>
                                                    <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Applied On</p>
                                                    <p className='text-sm font-semibold text-slate-800'>{formatDate(loan.created_at)}</p>
                                                </div>
                                            </div>

                                            <div className='flex items-start gap-3'>
                                                <div className='p-2 bg-slate-100 rounded-lg mt-1'>
                                                    <Calendar className='text-slate-600' size={18} />
                                                </div>
                                                <div>
                                                    <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Due Date</p>
                                                    <p className='text-sm font-semibold text-slate-800'>{formatDate(loan.due_date)}</p>
                                                </div>
                                            </div>

                                            <div className='flex items-start gap-3'>
                                                <div className='p-2 bg-slate-100 rounded-lg mt-1'>
                                                    <User className='text-slate-600' size={18} />
                                                </div>
                                                <div>
                                                    <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Guarantor</p>
                                                    <p className='text-sm font-semibold text-slate-800'>
                                                        {loan.guarantor_name || <span className='text-slate-400 italic'>No Guarantor</span>}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
          
        </div>
    )
}