import React, { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Eye, Search, Filter, UserCircle, Shield, User, Lock, Unlock, AlertCircle } from 'lucide-react'
import axios from 'axios'

export default function Userdata() {
    const [users, setUsers] = useState([])
    const [nicInfo, setNicInfo] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [filterRole, setFilterRole] = useState('all')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [actionLoading, setActionLoading] = useState({})

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = () => {
        setLoading(true)
        Promise.all([
            axios.get("http://localhost:3000/user"),
            axios.get("http://localhost:3000/nic/")
        ]).then(([usersRes, nicRes]) => {
            setUsers(usersRes.data.users)
            setNicInfo(nicRes.data.nic_info)
            setLoading(false)
        }).catch(err => {
            console.error(err)
            setError("Failed to load data")
            setLoading(false)
        })
    }

    const getNicByUserId = (userId) => {
        return nicInfo.find(nic => nic.user_id === userId)
    }

    const filteredUsers = users.filter(item => {
        const matchesSearch = 
            item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.phone_number?.includes(searchTerm) ||
            item.user_id.toString().includes(searchTerm)
        
        const matchesFilter = 
            filterRole === 'all' || 
            item.role === filterRole
        
        return matchesSearch && matchesFilter
    })

    const handleBlockUnblock = async (user_id, currentBlockStatus) => {
        const action = currentBlockStatus === 1 ? 'unblock' : 'block'
        const confirmMessage = `Are you sure you want to ${action} this user?`
        
        if (!window.confirm(confirmMessage)) {
            return
        }

        setError('')
        setSuccess('')
        setActionLoading(prev => ({ ...prev, [user_id]: 'block' }))

        try {
            await axios.put(`http://localhost:3000/user/updateuser/${user_id}`, {
                is_blocked: currentBlockStatus === 1 ? 0 : 1
            })

            // Update local state
            setUsers(prev => prev.map(user => 
                user.user_id === user_id 
                    ? { ...user, is_blocked: currentBlockStatus === 1 ? 0 : 1 }
                    : user
            ))

            setSuccess(`User ${action}ed successfully!`)
            setTimeout(() => setSuccess(''), 3000)
        } catch (err) {
            console.error('Block/Unblock error:', err)
            setError(`Failed to ${action} user. Please try again.`)
        } finally {
            setActionLoading(prev => ({ ...prev, [user_id]: null }))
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
                <h2 className='text-3xl font-bold text-slate-800 mb-2'>User Management</h2>
                <p className='text-slate-600'>Manage system users and their information</p>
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
                        placeholder='Search by name, email, phone, or user ID...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent'
                    />
                </div>
                <div className='flex items-center gap-2'>
                    <Filter size={20} className='text-slate-400' />
                    <select
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                        className='px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent bg-white'
                    >
                        <option value='all'>All Roles</option>
                        <option value='admin'>Admin</option>
                        <option value='user'>User</option>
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
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>User ID</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Name</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Email</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Phone Number</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Role</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Status</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>NIC</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>NIC Image</th>
                                    <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-slate-200'>
                                {filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan='9' className='px-6 py-12 text-center text-slate-500'>
                                            No users found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((item) => {
                                        const userNic = getNicByUserId(item.user_id)
                                        return (
                                            <tr key={item.user_id} className='hover:bg-slate-50 transition-colors'>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900'>
                                                    #{item.user_id}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                    <div className='flex items-center gap-2'>
                                                        <UserCircle size={20} className='text-slate-400' />
                                                        <span className='font-medium'>{item.name}</span>
                                                    </div>
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                    {item.email}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                    {item.phone_number}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap'>
                                                    {item.role === 'admin' ? (
                                                        <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700'>
                                                            <Shield size={12} />
                                                            Admin
                                                        </span>
                                                    ) : (
                                                        <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700'>
                                                            <User size={12} />
                                                            User
                                                        </span>
                                                    )}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap'>
                                                    {item.is_blocked === 1 ? (
                                                        <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700'>
                                                            <Lock size={12} />
                                                            Blocked
                                                        </span>
                                                    ) : (
                                                        <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700'>
                                                            <Unlock size={12} />
                                                            Active
                                                        </span>
                                                    )}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-slate-700'>
                                                    {userNic ? (
                                                        <span className='font-mono bg-slate-100 px-2 py-1 rounded'>
                                                            {userNic.nic}
                                                        </span>
                                                    ) : (
                                                        <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700'>
                                                            <XCircle size={12} />
                                                            Not Updated
                                                        </span>
                                                    )}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm'>
                                                    {userNic && userNic.nic_image_url ? (
                                                        <button
                                                            onClick={() => handleViewNIC(userNic.nic_image_url)}
                                                            className='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors'
                                                        >
                                                            <Eye size={14} />
                                                            View Image
                                                        </button>
                                                    ) : (
                                                        <span className='text-slate-400 text-xs'>No Image</span>
                                                    )}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm'>
                                                    {item.role === 'user' ? (
                                                        <button
                                                            onClick={() => handleBlockUnblock(item.user_id, item.is_blocked)}
                                                            disabled={actionLoading[item.user_id] === 'block'}
                                                            className={`px-3 py-1.5 text-xs font-medium text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                                                                item.is_blocked === 1 
                                                                    ? 'bg-[#56bc6b] hover:bg-[#45a85a]' 
                                                                    : 'bg-red-600 hover:bg-red-700'
                                                            }`}
                                                        >
                                                            {actionLoading[item.user_id] === 'block' ? (
                                                                <span className='flex items-center gap-1'>
                                                                    <div className='animate-spin rounded-full h-3 w-3 border-b-2 border-white'></div>
                                                                    Processing...
                                                                </span>
                                                            ) : (
                                                                <>
                                                                    {item.is_blocked === 1 ? (
                                                                        <span className='flex items-center gap-1'>
                                                                            <Unlock size={14} />
                                                                            Unblock
                                                                        </span>
                                                                    ) : (
                                                                        <span className='flex items-center gap-1'>
                                                                            <Lock size={14} />
                                                                            Block
                                                                        </span>
                                                                    )}
                                                                </>
                                                            )}
                                                        </button>
                                                    ) : (
                                                        <span className='text-slate-400 text-xs italic'>Admin User</span>
                                                    )}
                                                </td>
                                            </tr>
                                        )
                                    })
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
                            <p className='text-slate-600 text-sm'>Total Users</p>
                            <p className='text-2xl font-bold text-slate-800'>{users.length}</p>
                        </div>
                        <UserCircle className='text-slate-400' size={32} />
                    </div>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Admin Users</p>
                            <p className='text-2xl font-bold text-purple-600'>
                                {users.filter(u => u.role === 'admin').length}
                            </p>
                        </div>
                        <Shield className='text-purple-400' size={32} />
                    </div>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Active Users</p>
                            <p className='text-2xl font-bold text-green-600'>
                                {users.filter(u => u.is_blocked === 0).length}
                            </p>
                        </div>
                        <Unlock className='text-green-400' size={32} />
                    </div>
                </div>
                <div className='bg-white rounded-lg shadow-sm px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <p className='text-slate-600 text-sm'>Blocked Users</p>
                            <p className='text-2xl font-bold text-red-600'>
                                {users.filter(u => u.is_blocked === 1).length}
                            </p>
                        </div>
                        <Lock className='text-red-400' size={32} />
                    </div>
                </div>
            </div>
        </div>
    )
}