import React, { useState, useEffect } from 'react';
import { DollarSign, Calendar, UserCheck, AlertCircle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function ApplyLoan() {
  const [loanAmount, setLoanAmount] = useState('');
  const [durationMonths, setDurationMonths] = useState('');
  const [guarantorId, setGuarantorId] = useState('');
  const [guarantors, setGuarantors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    if (user_id) {
      fetchGuarantors();
    }
  }, [user_id]);

  const fetchGuarantors = async () => {
    try {
      const response = await fetch(`http://localhost:3000/guarantor/user/${user_id}`);
      const data = await response.json();
      
      if (data?.guarantors && Array.isArray(data.guarantors)) {
        setGuarantors(data.guarantors);
      } else {
        setGuarantors([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Error loading guarantors");
    }
  };

  const calculateDueDate = (months) => {
    const today = new Date();
    today.setMonth(today.getMonth() + Number(months));
    return today.toISOString().split("T")[0];
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    if (!loanAmount || !durationMonths || !guarantorId) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    try {
      const dueDate = calculateDueDate(durationMonths);

      const response = await fetch('http://localhost:3000/loan/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id,
          guarantor_id: guarantorId,
          loan_amount: Number(loanAmount),
          due_date: dueDate
        })
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess("Loan submitted successfully!");
        setLoanAmount('');
        setDurationMonths('');
        setGuarantorId('');
        
        // Navigate to dashboard after 1 second
        setTimeout(() => {
          navigate('/user');
        }, 1000);
      } else {
        setError(result.error || "Error submitting loan");
        setLoading(false);
      }
    } catch (err) {
      setError("Server error");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Loan Application</h1>
          <p className="text-gray-600">Complete the form below to apply for your loan</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Accent Bar */}
          <div className="h-2 bg-gradient-to-r from-[#56bc6b] to-[#45a85a]"></div>
          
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

            {/* Form Fields */}
            <div className="space-y-6">
              {/* Loan Amount */}
              <div>
                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2">
                  <DollarSign className="w-5 h-5 text-[#56bc6b]" />
                  Loan Amount (Rs)
                </label>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-[#56bc6b] focus:outline-none transition-colors"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2">
                  <Calendar className="w-5 h-5 text-[#56bc6b]" />
                  Duration (Months)
                </label>
                <input
                  type="number"
                  value={durationMonths}
                  onChange={(e) => setDurationMonths(e.target.value)}
                  placeholder="Enter duration"
                  className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-[#56bc6b] focus:outline-none transition-colors"
                />
                {durationMonths && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">
                      Expected Due Date: <span className="font-bold text-gray-800">{calculateDueDate(durationMonths)}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* Guarantor */}
              <div>
                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2">
                  <UserCheck className="w-5 h-5 text-[#56bc6b]" />
                  Select Guarantor
                </label>
                <select
                  value={guarantorId}
                  onChange={(e) => setGuarantorId(e.target.value)}
                  className="w-full border-2 border-gray-200 p-3 rounded-lg focus:border-[#56bc6b] focus:outline-none transition-colors bg-white cursor-pointer"
                >
                  <option value="">-- Choose a guarantor --</option>
                  {guarantors.length > 0 ? (
                    guarantors.map((g) => (
                      <option key={g.guarantor_id} value={g.guarantor_id}>
                        {g.full_name} (NIC: {g.nic})
                      </option>
                    ))
                  ) : (
                    <option disabled>No guarantors found</option>
                  )}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              onClick={handleSubmit}
              className="w-full mt-8 bg-[#56bc6b] hover:bg-[#45a85a] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Submitting...
                </span>
              ) : (
                "Submit Loan Application"
              )}
            </button>
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Need help? Contact our support team for assistance.</p>
        </div>
      </div>
       
    </div>
  );
}