import React, { useState } from 'react';
import axios from 'axios';

export default function Addadmin() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [cpassword, setCpassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!email || !name || !phone || !password || !cpassword) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }

    if (password !== cpassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (password.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      
      const res = await axios.post("http://localhost:3000/user", {
        name: name,
        email: email,
        phone_number: phone,
        password: password,
        role: "admin"
      });
      
      console.log(res);
      setMessage({ type: 'success', text: 'Admin registered successfully!' });
      
      // Clear form
      setEmail('');
      setName('');
      setPhone('');
      setPassword('');
      setCpassword('');
      
    } catch (err) {
      console.log(err);
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.message || 'Registration failed. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen  flex flex-col">
        <div>
        <h2 className='text-3xl font-bold text-slate-800 mb-2'>Add Administrator</h2>
        <p className='text-slate-600'>Create new admin accounts</p>
        </div>
        <div className='flex items-center justify-center'>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">

          <h2 className="text-2xl font-semibold text-accent mb-2">
            Register Admin
          </h2>
        </div>

        {message.text && (
          <div className={`p-4 rounded-lg mb-4 ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-700 border border-green-300' 
              : 'bg-red-100 text-red-700 border border-red-300'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full h-12 border-2 border-indigo-300 rounded-lg px-4 text-lg mb-4 focus:outline-none focus:ring-indigo-500 focus:ring-2 focus:border-transparent"
          />

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Full Name"
            className="w-full h-12 border-2 border-indigo-300 rounded-lg px-4 text-lg mb-4 focus:outline-none focus:ring-indigo-500 focus:ring-2 focus:border-transparent"
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            placeholder="Phone Number"
            className="w-full h-12 border-2 border-indigo-300 rounded-lg px-4 text-lg mb-4 focus:outline-none focus:ring-indigo-500 focus:ring-2 focus:border-transparent"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full h-12 border-2 border-indigo-300 rounded-lg px-4 text-lg mb-4 focus:outline-none focus:ring-indigo-500 focus:ring-2 focus:border-transparent"
          />

          <input
            value={cpassword}
            onChange={(e) => setCpassword(e.target.value)}
            type="password"
            placeholder="Confirm Password"
            className="w-full h-12 border-2 border-indigo-300 rounded-lg px-4 text-lg mb-6 focus:outline-none focus:ring-indigo-500 focus:ring-2 focus:border-transparent"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-accent/80 hover:bg-accent/100 text-white font-semibold rounded-lg transition-colors disabled:bg-accent/50 disabled:cursor-not-allowed"
          >
            {loading ? 'Registering...' : 'Register Admin'}
          </button>
        </form>

        </div>
      </div>
    </div>
  );
}