import React, { useState, useEffect } from 'react'
import { FileText, Download, Calendar, DollarSign, Users, TrendingUp, AlertCircle, CheckCircle, BarChart3, PieChart, Activity } from 'lucide-react'
import axios from 'axios'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

export default function Reports() {
  const [loading, setLoading] = useState({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [dashboardData, setDashboardData] = useState(null)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [dateRange, setDateRange] = useState({
    start_date: '',
    end_date: ''
  })

  useEffect(() => {
    fetchDashboardSummary()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchDashboardSummary = async () => {
    try {
      const response = await axios.get('http://localhost:3000/repo/dashboard', { responseType: 'json' })
      setDashboardData(response?.data?.summary ?? null)
    } catch (err) {
      console.error('Dashboard fetch error:', err)
      setError('Failed to load dashboard summary')
      setTimeout(() => setError(''), 4000)
    }
  }

  const downloadReport = async (reportType) => {
    setLoading(prev => ({ ...prev, [reportType]: true }))
    setError('')
    setSuccess('')

    try {
      let url = `http://localhost:3000/repo/${reportType}`
      let params = {}
      let fileName = ''
      let columns = []
      let title = ''

      // Determine URL and parameters based on report type
      switch (reportType) {
        case 'loan-status':
          title = 'Loan Status Report'
          fileName = 'loan_status_report.pdf'
          columns = [
            { header: 'Loan ID', dataKey: 'loan_id' },
            { header: 'Amount (LKR)', dataKey: 'loan_amount' },
            { header: 'Status', dataKey: 'status' },
            { header: 'User ID', dataKey: 'user_id' },
            { header: 'Guarantor ID', dataKey: 'guarantor_id' },
            { header: 'Created At', dataKey: 'created_at' },
          ]
          break
        case 'overdue-loans':
          title = 'Overdue Loans Report'
          fileName = 'overdue_loans_report.pdf'
          columns = [
            { header: 'Loan ID', dataKey: 'loan_id' },
            { header: 'Amount (LKR)', dataKey: 'loan_amount' },
            { header: 'Due Date', dataKey: 'due_date' },
            { header: 'Days Overdue', dataKey: 'days_overdue' },
            { header: 'User ID', dataKey: 'user_id' },
          ]
          break
        case 'user-activity':
          title = 'User Activity Report'
          fileName = 'user_activity_report.pdf'
          columns = [
            { header: 'User ID', dataKey: 'user_id' },
            { header: 'Full Name', dataKey: 'full_name' },
            { header: 'Email', dataKey: 'email' },
            { header: 'Loans Taken', dataKey: 'loans_taken' },
            { header: 'Loans Settled', dataKey: 'loans_settled' },
          ]
          break
        case 'monthly-loans':
          title = `Monthly Loan Report (${selectedYear})`
          fileName = `monthly_loan_report_${selectedYear}.pdf`
          params = { year: selectedYear }
          columns = [
            { header: 'Month', dataKey: 'month_name' },
            { header: 'Total Loans', dataKey: 'total_loans' },
            { header: 'Total Amount (LKR)', dataKey: 'total_loan_amount' },
            { header: 'Approved Loans', dataKey: 'approved_loans' },
          ]
          break
        case 'guarantor-performance':
          title = 'Guarantor Performance Report'
          fileName = 'guarantor_performance_report.pdf'
          columns = [
            { header: 'Guarantor ID', dataKey: 'guarantor_id' },
            { header: 'Full Name', dataKey: 'full_name' },
            { header: 'Total Guarantees', dataKey: 'total_guarantees' },
            { header: 'Active Loans', dataKey: 'active_loans' },
            { header: 'Settled Loans', dataKey: 'settled_loans' },
          ]
          break
        case 'financial-summary':
          title = 'Financial Summary Report'
          fileName = 'financial_summary_report.pdf'
          if (dateRange.start_date && dateRange.end_date) {
            params = dateRange
            title += ` (${dateRange.start_date} to ${dateRange.end_date})`
          } else {
            setError('Please select both start and end dates for the Financial Summary.')
            setLoading(prev => ({ ...prev, [reportType]: false }))
            return
          }
          break
        default:
          throw new Error('Invalid report type')
      }

      // Fetch the data from the backend
      const response = await axios.get(url, { params, responseType: 'json' })
      console.log('Full API Response:', response.data)
      
      // Try different response structures
      let data = response?.data?.reportData || response?.data?.data || response?.data
      
      // If data is an object with a single key, extract that value
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        console.log('Data is object, checking for wrapped array...', Object.keys(data))
        
        // Check if object has a property that contains the array
        const possibleKeys = ['reportData', 'data', 'results', 'rows', 'records', 'loans', 'users', 'guarantors', 'reports']
        for (const key of possibleKeys) {
          if (data[key] && Array.isArray(data[key])) {
            console.log(`Found array in data.${key}`)
            data = data[key]
            break
          }
        }
        
        // If still an object, try to get the first property that's an array
        if (!Array.isArray(data)) {
          const keys = Object.keys(data)
          for (const key of keys) {
            if (Array.isArray(data[key])) {
              console.log(`Found array in data.${key} (first array property)`)
              data = data[key]
              break
            }
          }
        }
      }
      
      // Validate data exists
      if (!data) {
        throw new Error('No data received from the server')
      }
      
      console.log('Processed data type:', Array.isArray(data) ? 'array' : typeof data)
      console.log('Data sample:', Array.isArray(data) ? data[0] : data)

      // Create PDF using imported jsPDF
      const doc = new jsPDF()
      
      doc.setFontSize(18)
      doc.text(title, 14, 22)
      doc.setFontSize(10)
      doc.setTextColor(100)
      doc.text(`Generated on: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 14, 28)

      if (reportType === 'financial-summary') {
        // Special handling for the Financial Summary (single object)
        if (!data) {
          doc.text('No financial data available for this range.', 14, 40)
        } else {
          let y = 40
          const addSummaryLine = (key, value) => {
            doc.text(`${key}:`, 14, y)
            doc.text(`LKR ${parseFloat(value).toLocaleString()}`, 100, y)
            y += 7
          }
          doc.setFontSize(12)
          doc.setTextColor(0)

          addSummaryLine('Total Approved Loans', data.total_approved_loans)
          addSummaryLine('Total Loans Settled', data.total_settled_loans)
          addSummaryLine('Total Amount Disbursed', data.total_amount_disbursed)
          addSummaryLine('Total Amount Repaid', data.total_amount_repaid)
          addSummaryLine('Outstanding Loan Balance', data.outstanding_loan_balance)
        }
      } else {
        // Standard table handling for all other reports (array data)
        
        // Final check: if still an object and not financial-summary, it might be a single-item report
        if (!Array.isArray(data) && typeof data === 'object') {
          console.warn('Data is still an object, wrapping in array:', data)
          data = [data]
        }
        
        if (!Array.isArray(data)) {
          console.error('Final data type:', typeof data, data)
          throw new Error(`Expected array data but received: ${typeof data}. Check console for details.`)
        }
        
        if (data.length === 0) {
          doc.setFontSize(12)
          doc.text('No data available for this report.', 14, 40)
        } else {
          const bodyData = data.map(row => columns.map(col => {
            let value = row[col.dataKey]
            // Format amounts
            if (col.header.includes('Amount')) {
              return `LKR ${parseFloat(value || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`
            }
            return value ?? 'N/A'
          }))

          autoTable(doc, {
            head: [columns.map(col => col.header)],
            body: bodyData,
            startY: 35,
            styles: { fontSize: 9 },
            headStyles: { fillColor: [86, 188, 107] },
            margin: { top: 30 }
          })
        }
      }

      doc.save(fileName)

      setSuccess(`Successfully generated ${fileName}`)
      setTimeout(() => setSuccess(''), 4000)

    } catch (err) {
      console.error('Report generation error:', err)
      console.error('Error details:', {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status
      })
      
      let errorMessage = 'An unknown error occurred'
      
      if (err.response) {
        errorMessage = `Server error: ${err.response.data?.message || err.response.statusText || 'Unknown server error'}`
      } else if (err.request) {
        errorMessage = 'No response from server. Please check if the backend is running.'
      } else {
        errorMessage = err.message
      }
      
      setError(`Failed to generate report: ${errorMessage}`)
      setTimeout(() => setError(''), 8000)
    } finally {
      setLoading(prev => ({ ...prev, [reportType]: false }))
    }
  }

  // Define the reports available
  const reportDefinitions = [
    {
      id: 'loan-status',
      name: 'Loan Status Report',
      description: 'Summary of all loan applications and their current status (Pending, Active, Settled).',
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-teal-500',
      hasYearFilter: false,
      hasDateRange: false
    },
    {
      id: 'overdue-loans',
      name: 'Overdue Loans Report',
      description: 'List of all active loans that have passed their due date.',
      icon: AlertCircle,
      gradient: 'from-rose-500 to-pink-500',
      hasYearFilter: false,
      hasDateRange: false
    },
    {
      id: 'user-activity',
      name: 'User Activity Report',
      description: 'List of users and their loan history (loans taken vs. settled).',
      icon: Users,
      gradient: 'from-blue-500 to-indigo-500',
      hasYearFilter: false,
      hasDateRange: false
    },
    {
      id: 'monthly-loans',
      name: 'Monthly Loan Report',
      description: 'Monthly breakdown of loan approvals and amounts for a specific year.',
      icon: Calendar,
      gradient: 'from-purple-500 to-violet-500',
      hasYearFilter: true,
      hasDateRange: false
    },
    {
      id: 'guarantor-performance',
      name: 'Guarantor Performance Report',
      description: 'Performance metrics of guarantors (total guarantees, active loans, settled loans).',
      icon: TrendingUp,
      gradient: 'from-orange-500 to-amber-500',
      hasYearFilter: false,
      hasDateRange: false
    },
    {
      id: 'financial-summary',
      name: 'Financial Summary Report',
      description: 'Key financial metrics like total disbursed, repaid, and outstanding balances within a date range.',
      icon: DollarSign,
      gradient: 'from-cyan-500 to-sky-500',
      hasYearFilter: false,
      hasDateRange: true
    },
  ]

  // Dashboard Card Component with enhanced styling
  const DashboardCard = ({ title, value, icon: Icon, gradient, delay }) => (
    <div 
      className={`group relative bg-gradient-to-br ${gradient} p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
      </div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex-1">
          <p className="text-white/90 text-sm font-medium mb-2 uppercase tracking-wide">{title}</p>
          <p className="text-white text-3xl font-bold drop-shadow-lg">{value}</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl group-hover:bg-white/30 transition-colors">
          <Icon className="w-8 h-8 text-white drop-shadow-md" />
        </div>
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
    </div>
  )

  const formatCurrency = (amount) => {
    if (amount === null || amount === undefined) return 'LKR 0.00'
    return `LKR ${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 font-sans'>
      {/* Header Section */}
      <header className='mb-10 relative'>
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-[#56bc6b]/20 to-blue-500/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -z-10"></div>
        
        <div className="flex items-center gap-4 mb-3">
          <div className="p-3 bg-gradient-to-br from-[#56bc6b] to-emerald-600 rounded-2xl shadow-lg">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className='text-4xl font-extrabold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent'>
              Reports Dashboard
            </h1>
            <p className='text-slate-600 mt-1 flex items-center gap-2'>
              <Activity className="w-4 h-4" />
              View key metrics and generate detailed reports for system monitoring
            </p>
          </div>
        </div>
      </header>

      {/* Alert Messages */}
      {(error || success) && (
        <div className={`mb-6 p-4 rounded-xl shadow-lg backdrop-blur-sm animate-slideIn ${
          error 
            ? 'bg-gradient-to-r from-red-500/10 to-rose-500/10 border-2 border-red-400 text-red-800' 
            : 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-2 border-green-400 text-green-800'
        }`}>
          <div className="flex items-center gap-3">
            {error ? <AlertCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
            <span className="font-medium">{error || success}</span>
          </div>
        </div>
      )}

      {/* Dashboard Summary */}
      <section className='mb-12'>
        <div className="flex items-center gap-3 mb-6">
          <PieChart className='w-6 h-6 text-[#56bc6b]' />
          <h2 className='text-2xl font-bold text-slate-800'>System Overview</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
        </div>
        
        {dashboardData ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn'>
            <DashboardCard
              title="Total Loan Amount"
              value={formatCurrency(dashboardData.total_loan_amount)}
              icon={DollarSign}
              gradient="from-emerald-500 to-teal-500"
              delay={0}
            />
            <DashboardCard
              title="Active Loan Balance"
              value={formatCurrency(dashboardData.active_loan_amount)}
              icon={TrendingUp}
              gradient="from-amber-500 to-orange-500"
              delay={100}
            />
            <DashboardCard
              title="Total Users"
              value={dashboardData.total_users}
              icon={Users}
              gradient="from-blue-500 to-indigo-500"
              delay={200}
            />
            <DashboardCard
              title="Pending Loans"
              value={dashboardData.pending_loans}
              icon={AlertCircle}
              gradient="from-rose-500 to-pink-500"
              delay={300}
            />
          </div>
        ) : (
          <div className='bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg text-center'>
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-[#56bc6b] mb-4"></div>
            <p className='text-slate-600 font-medium'>Loading dashboard summary...</p>
          </div>
        )}
      </section>

      {/* Report Generation Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Download className='w-6 h-6 text-[#56bc6b]' />
          <h2 className='text-2xl font-bold text-slate-800'>Generate Reports</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {reportDefinitions.map((report, index) => {
            const Icon = report.icon
            return (
              <div 
                key={report.id} 
                className='group bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-200/50 hover:border-transparent relative overflow-hidden'
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${report.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className='relative z-10'>
                  {/* Header */}
                  <div className='mb-5'>
                    <div className='flex items-start gap-4 mb-3'>
                      <div className={`p-3 bg-gradient-to-br ${report.gradient} rounded-xl shadow-md group-hover:shadow-lg transition-shadow`}>
                        <Icon className='w-6 h-6 text-white' />
                      </div>
                      <div className="flex-1">
                        <h3 className='text-lg font-bold text-slate-800 group-hover:text-slate-900 transition-colors mb-1'>
                          {report.name}
                        </h3>
                        <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${report.gradient} transition-all duration-500 rounded-full`}></div>
                      </div>
                    </div>
                    <p className='text-sm text-slate-600 leading-relaxed'>{report.description}</p>
                  </div>

                  {/* Filters */}
                  <div className='space-y-4 mb-5'>
                    {report.hasYearFilter && (
                      <div>
                        <label htmlFor={`year-select-${report.id}`} className='block text-sm font-semibold text-slate-700 mb-2'>
                          Select Year
                        </label>
                        <select
                          id={`year-select-${report.id}`}
                          value={selectedYear}
                          onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                          className='w-full px-4 py-2.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent bg-white/50 backdrop-blur-sm transition-all hover:border-slate-300'
                        >
                          {[...Array(5)].map((_, i) => {
                            const year = new Date().getFullYear() - i
                            return <option key={year} value={year}>{year}</option>
                          })}
                        </select>
                      </div>
                    )}

                    {report.hasDateRange && (
                      <div className='space-y-3'>
                        <div>
                          <label htmlFor={`start-date-${report.id}`} className='block text-sm font-semibold text-slate-700 mb-2'>
                            Start Date
                          </label>
                          <input
                            type='date'
                            id={`start-date-${report.id}`}
                            value={dateRange.start_date}
                            onChange={(e) => setDateRange(prev => ({ ...prev, start_date: e.target.value }))}
                            className='w-full px-4 py-2.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent bg-white/50 backdrop-blur-sm transition-all hover:border-slate-300'
                          />
                        </div>
                        <div>
                          <label htmlFor={`end-date-${report.id}`} className='block text-sm font-semibold text-slate-700 mb-2'>
                            End Date
                          </label>
                          <input
                            type='date'
                            id={`end-date-${report.id}`}
                            value={dateRange.end_date}
                            onChange={(e) => setDateRange(prev => ({ ...prev, end_date: e.target.value }))}
                            className='w-full px-4 py-2.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#56bc6b] focus:border-transparent bg-white/50 backdrop-blur-sm transition-all hover:border-slate-300'
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Download Button */}
                  <button
                    onClick={() => downloadReport(report.id)}
                    disabled={loading[report.id]}
                    className={`w-full bg-gradient-to-r ${report.gradient} hover:shadow-lg disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-95 shadow-md`}
                  >
                    {loading[report.id] ? (
                      <>
                        <div className='animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent'></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Download size={20} className="group-hover:animate-bounce" />
                        <span>Download Report</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}