import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071A3D] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#102A56] rounded-2xl shadow-xl p-8 border border-[#1C275C]">
        <h1 className="text-3xl font-bold text-[#F5C542] mb-2 text-center">
          Create Your Account
        </h1>
        <p className="text-[#F5F7FA]/70 text-center mb-6">
          Join NorthStar and share your creativity
        </p>

        {error && (
          <div className="bg-red-900/40 border border-red-500 text-red-200 text-sm rounded-lg px-4 py-3 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
              placeholder="yourusername"
            />
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
              placeholder="At least 6 characters"
            />
          </div>

          <div>
            <label className="block text-[#F5F7FA] text-sm mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full bg-[#071A3D] border border-[#1C275C] rounded-lg px-4 py-2 text-[#F5F7FA] focus:outline-none focus:border-[#F5C542] transition"
              placeholder="Re-enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F5C542] text-[#071A3D] font-semibold py-2.5 rounded-lg hover:bg-[#FFD966] transition disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-[#F5F7FA]/70 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#F5C542] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;