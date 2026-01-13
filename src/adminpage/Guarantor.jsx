import React, { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Eye, Search, Filter, AlertCircle } from 'lucide-react'
import axios from 'axios'

export default function Guarantor() {
    const [guarantors, setGuarantors] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [filterVerified, setFilterVerified] = useState('all')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [actionLoading, setActionLoading] = useState({})

    useEffect(() => {
        fetchGuarantors()
    }, [])

    const fetchGuarantors = () => {
        setLoading(true)
        axios.get("http://localhost:3000/guarantor")
            .then((res) => {
                setGuarantors(res.data.guarantors)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setError("Failed to load guarantors")
                setLoading(false)
            })
    }

    const filteredGuarantors = guarantors.filter(item => {
        const matchesSearch = item.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.nic.includes(searchTerm) ||
                            (item.phone_number && item.phone_number.includes(searchTerm))
        const matchesFilter = filterVerified === 'all' || 
                            (filterVerified === 'verified' && item.is_verified === 1) ||
                            (filterVerified === 'unverified' && item.is_verified === 0)
        return matchesSearch && matchesFilter
    })

    const handleVerify = async (guarantor_id) => {
        setError('')
        setSuccess('')
        setActionLoading(prev => ({ ...prev, [guarantor_id]: 'verify' }))

        try {
            await axios.put(`http://localhost:3000/guarantor/${guarantor_id}`, {
                is_verified: 1
            })

            // Update local state
            setGuarantors(prev => prev.map(g => 
                g.guarantor_id === guarantor_id 
                    ? { ...g, is_verified: 1 }
                    : g
            ))

            setSuccess('Guarantor verified successfully!')
            
            // Clear success message after 3 seconds
            setTimeout(() => setSuccess(''), 3000)
        } catch (err) {
            console.error('Verify error:', err)
            setError('Failed to verify guarantor. Please try again.')
        } finally {
            setActionLoading(prev => ({ ...prev, [guarantor_id]: null }))
        }
    }

    const handleViewNIC = (url) => {
        if (url) {
            window.open(url, '_blank')
        } else {
            setError('No NIC image available')
            setTimeout(() => setError(''), 3000)
        }
    }

    return (
        <div className='w-full h-full'>
            {/* Header */}
            <div className='mb-6'>
                <h2 className='text-3xl font-bold text-slate-800 mb-2'>Guarantor Management</h2>
                <p className='text-slate-600'>Manage and verify guarantor information</p>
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
                        placeholder='Search by name, NIC, or phone...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent'
                    />
                </div>
                <div className='flex items-center gap-2'>
                    <Filter size={20} className='text-slate-400' />
                    <select
                        value={filterVerified}
                        onChange={(e) => setFilterVerified(e.target.value)}
                        className='px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent bg-white'
                    >
                        <option value='all'>All Status</option>
                        <option value='verified'>Verified</option>
                        <option value='unverified'>Unverified</option>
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
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>ID</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Full Name</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>NIC</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Phone</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>User ID</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Status</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-slate-200'>
                                {filteredGuarantors.length === 0 ? (
                                    <tr>
                                        <td colSpan='7' className='px-6 py-12 text-center text-slate-500'>
                                            No guarantors found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredGuarantors.map((item) => (
                                        <tr key={item.guarantor_id} className='hover:bg-slate-50 transition-colors'>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900'>
                                                #{item.guarantor_id}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                {item.full_name}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-mono'>
                                                {item.nic}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                {item.phone_number || 'N/A'}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                #{item.user_id}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                {item.is_verified === 1 ? (
                                                    <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700'>
                                                        <CheckCircle size={14} />
                                                        Verified
                                                    </span>
                                                ) : (
                                                    <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700'>
                                                        <XCircle size={14} />
                                                        Unverified
                                                    </span>
                                                )}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm'>
                                                <div className='flex items-center gap-2'>
                                                    <button
                                                        onClick={() => handleViewNIC(item.nic_image_url)}
                                                        className='p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors'
                                                        title='View NIC'
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    {item.is_verified === 0 && (
                                                        <button
                                                            onClick={() => handleVerify(item.guarantor_id)}
                                                            disabled={actionLoading[item.guarantor_id] === 'verify'}
                                                            className='px-3 py-1.5 text-xs font-medium text-white bg-[#56bc6b] hover:bg-[#45a85a] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                                        >
                                                            {actionLoading[item.guarantor_id] === 'verify' ? (
                                                                <span className='flex items-center gap-1'>
                                                                    <div className='animate-spin rounded-full h-3 w-3 border-b-2 border-white'></div>
                                                                    Verifying...
                                                                </span>
                                                            ) : (
                                                                'Verify'
                                                            )}
                                                        </button>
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
            <div className='mt-6 flex flex-wrap gap-4'>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4 flex-1 min-w-[200px]'>
                    <p className='text-slate-600 text-sm'>Total Guarantors</p>
                    <p className='text-2xl font-bold text-slate-800'>{guarantors.length}</p>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4 flex-1 min-w-[200px]'>
                    <p className='text-slate-600 text-sm'>Verified</p>
                    <p className='text-2xl font-bold text-green-600'>
                        {guarantors.filter(g => g.is_verified === 1).length}
                    </p>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4 flex-1 min-w-[200px]'>
                    <p className='text-slate-600 text-sm'>Pending Verification</p>
                    <p className='text-2xl font-bold text-amber-600'>
                        {guarantors.filter(g => g.is_verified === 0).length}
                    </p>
                </div>
            </div>
        </div>
    )
}