import React, { useState, useEffect } from 'react'
import { CheckCircle, XCircle, DollarSign, Calendar, AlertCircle, Search, Filter } from 'lucide-react'
import axios from 'axios'

export default function Loan() {
    const [loans, setLoans] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [filterStatus, setFilterStatus] = useState('all')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [actionLoading, setActionLoading] = useState({})

    useEffect(() => {
        fetchLoans()
    }, [])

    const fetchLoans = () => {
        setLoading(true)
        axios.get("http://localhost:3000/loan/all")
            .then((res) => {
                setLoans(res.data.loan)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setError("Failed to load loans")
                setLoading(false)
            })
    }

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    const formatCurrency = (amount) => {
        return `Rs. ${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }

    const filteredLoans = loans.filter(item => {
        const matchesSearch = 
            item.borrower_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.guarantor_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.loan_id.toString().includes(searchTerm) ||
            item.loan_amount.toString().includes(searchTerm)
        
        const matchesFilter = 
            filterStatus === 'all' || 
            (filterStatus === 'approved' && item.is_approved === 1) ||
            (filterStatus === 'pending' && item.is_approved === 0) ||
            (filterStatus === 'settled' && item.is_settled === 1) ||
            (filterStatus === 'active' && item.is_settled === 0)
        
        return matchesSearch && matchesFilter
    })

    const handleApprove = async (loan_id) => {
        if (!window.confirm('Are you sure you want to approve this loan?')) {
            return
        }

        setError('')
        setSuccess('')
        setActionLoading(prev => ({ ...prev, [loan_id]: 'approve' }))

        try {
            await axios.put(`http://localhost:3000/loan/update/${loan_id}`, {
                is_approved: 1
            })

            // Update local state
            setLoans(prev => prev.map(loan => 
                loan.loan_id === loan_id 
                    ? { ...loan, is_approved: 1 }
                    : loan
            ))

            setSuccess('Loan approved successfully!')
            setTimeout(() => setSuccess(''), 3000)
        } catch (err) {
            console.error('Approve error:', err)
            setError('Failed to approve loan. Please try again.')
        } finally {
            setActionLoading(prev => ({ ...prev, [loan_id]: null }))
        }
    }

    const handleSettle = async (loan_id) => {
        if (!window.confirm('Are you sure you want to mark this loan as settled?')) {
            return
        }

        setError('')
        setSuccess('')
        setActionLoading(prev => ({ ...prev, [loan_id]: 'settle' }))

        try {
            await axios.put(`http://localhost:3000/loan/update/${loan_id}`, {
                is_settled: 1
            })

            // Update local state
            setLoans(prev => prev.map(loan => 
                loan.loan_id === loan_id 
                    ? { ...loan, is_settled: 1 }
                    : loan
            ))

            setSuccess('Loan marked as settled successfully!')
            setTimeout(() => setSuccess(''), 3000)
        } catch (err) {
            console.error('Settle error:', err)
            setError('Failed to settle loan. Please try again.')
        } finally {
            setActionLoading(prev => ({ ...prev, [loan_id]: null }))
        }
    }

    return (
        <div className='w-full h-full'>
            {/* Header */}
            <div className='mb-6'>
                <h2 className='text-3xl font-bold text-slate-800 mb-2'>Loan Management</h2>
                <p className='text-slate-600'>View and manage all loan applications</p>
            </div>

            {/* Alert Messages */}
            {error && (
                <div className='mb-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3'>
                    <AlertCircle className='w-5 h-5 text-red-500 flex-shrink-0 mt-0.5' />
                    <p className='text-red-800 font-medium'>{error}</p>
                </div>
            )}
            
            {success && (
                <div className='mb-4 p-4 bg-green-50 border-l-4 border-[#56bc6b] rounded-r-lg flex items-start gap-3'>
                    <CheckCircle className='w-5 h-5 text-[#56bc6b] flex-shrink-0 mt-0.5' />
                    <p className='text-green-800 font-medium'>{success}</p>
                </div>
            )}

            {/* Filters and Search */}
            <div className='bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-4'>
                <div className='flex-1 relative'>
                    <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400' size={20} />
                    <input
                        type='text'
                        placeholder='Search by borrower, guarantor, loan ID, or amount...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent'
                    />
                </div>
                <div className='flex items-center gap-2'>
                    <Filter size={20} className='text-slate-400' />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className='px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent bg-white'
                    >
                        <option value='all'>All Loans</option>
                        <option value='approved'>Approved</option>
                        <option value='pending'>Pending Approval</option>
                        <option value='settled'>Settled</option>
                        <option value='active'>Active</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className='bg-white rounded-xl shadow-sm overflow-hidden'>
                {loading ? (
                    <div className='flex items-center justify-center py-12'>
                        <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-[#56bc6b]'></div>
                    </div>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full'>
                            <thead className='bg-slate-50 border-b border-slate-200'>
                                <tr>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Loan ID</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Loan Amount</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Created Date</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Due Date</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Approval</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Settlement</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Borrower</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Guarantor</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-slate-200'>
                                {filteredLoans.length === 0 ? (
                                    <tr>
                                        <td colSpan='9' className='px-6 py-12 text-center text-slate-500'>
                                            No loans found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredLoans.map((item) => (
                                        <tr key={item.loan_id} className='hover:bg-slate-50 transition-colors'>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900'>
                                                #{item.loan_id}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600'>
                                                {formatCurrency(item.loan_amount)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                {formatDate(item.created_at)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                {formatDate(item.due_date)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                {item.is_approved === 1 ? (
                                                    <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700'>
                                                        <CheckCircle size={12} />
                                                        Approved
                                                    </span>
                                                ) : (
                                                    <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700'>
                                                        <XCircle size={12} />
                                                        Pending
                                                    </span>
                                                )}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                {item.is_settled === 1 ? (
                                                    <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700'>
                                                        <CheckCircle size={12} />
                                                        Settled
                                                    </span>
                                                ) : (
                                                    <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700'>
                                                        <Calendar size={12} />
                                                        Active
                                                    </span>
                                                )}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                <div>
                                                    <div className='font-medium'>{item.borrower_name}</div>
                                                    <div className='text-xs text-slate-500'>ID: #{item.user_id}</div>
                                                </div>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                {item.guarantor_name ? (
                                                    <div>
                                                        <div className='font-medium'>{item.guarantor_name}</div>
                                                        <div className='text-xs text-slate-500'>ID: #{item.guarantor_id}</div>
                                                    </div>
                                                ) : (
                                                    <span className='text-slate-400'>No Guarantor</span>
                                                )}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm'>
                                                <div className='flex items-center gap-2'>
                                                    {item.is_approved === 0 && (
                                                        <button
                                                            onClick={() => handleApprove(item.loan_id)}
                                                            disabled={actionLoading[item.loan_id] === 'approve'}
                                                            className='px-3 py-1.5 text-xs font-medium text-white bg-[#56bc6b] hover:bg-[#45a85a] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                                        >
                                                            {actionLoading[item.loan_id] === 'approve' ? (
                                                                <span className='flex items-center gap-1'>
                                                                    <div className='animate-spin rounded-full h-3 w-3 border-b-2 border-white'></div>
                                                                    Approving...
                                                                </span>
                                                            ) : (
                                                                'Approve'
                                                            )}
                                                        </button>
                                                    )}
                                                    {item.is_settled === 0 && item.is_approved === 1 && (
                                                        <button
                                                            onClick={() => handleSettle(item.loan_id)}
                                                            disabled={actionLoading[item.loan_id] === 'settle'}
                                                            className='px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                                        >
                                                            {actionLoading[item.loan_id] === 'settle' ? (
                                                                <span className='flex items-center gap-1'>
                                                                    <div className='animate-spin rounded-full h-3 w-3 border-b-2 border-white'></div>
                                                                    Settling...
                                                                </span>
                                                            ) : (
                                                                'Settle'
                                                            )}
                                                        </button>
                                                    )}
                                                    {(item.is_approved === 1 && item.is_settled === 1) && (
                                                        <span className='text-xs text-slate-400 italic'>Completed</span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Stats Footer */}
            <div className='mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Total Loans</p>
                            <p className='text-2xl font-bold text-slate-800'>{loans.length}</p>
                        </div>
                        <DollarSign className='text-slate-400' size={32} />
                    </div>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Pending Approval</p>
                            <p className='text-2xl font-bold text-amber-600'>
                                {loans.filter(l => l.is_approved === 0).length}
                            </p>
                        </div>
                        <XCircle className='text-amber-400' size={32} />
                    </div>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Active Loans</p>
                            <p className='text-2xl font-bold text-green-600'>
                                {loans.filter(l => l.is_approved === 1 && l.is_settled === 0).length}
                            </p>
                        </div>
                        <CheckCircle className='text-green-400' size={32} />
                    </div>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Total Amount</p>
                            <p className='text-2xl font-bold text-blue-600'>
                                {formatCurrency(loans.reduce((sum, l) => sum + parseFloat(l.loan_amount), 0))}
                            </p>
                        </div>
                        <DollarSign className='text-blue-400' size={32} />
                    </div>
                </div>
            </div>
        </div>
    )
}