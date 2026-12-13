import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Loader2 } from 'lucide-react';
import AuthShell from '../components/AuthShell';

const Login = () => {
    const { login, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated) navigate('/feed');
    }, [isAuthenticated, navigate]);

    const { email, password } = formData;
    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login({ email, password });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthShell
            title="Log in"
            footer={<>New to SmartStudy? <Link to="/register" className="font-semibold text-pen hover:underline underline-offset-4">Create an account</Link></>}
        >
            <form className="space-y-5" onSubmit={onSubmit}>
                <div>
                    <label htmlFor="email" className="field-label">Email</label>
                    <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={onChange} className="field" />
                </div>
                <div>
                    <label htmlFor="password" className="field-label">Password</label>
                    <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={onChange} className="field" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                    {loading ? (<><Loader2 className="animate-spin w-4 h-4" />Logging in…</>) : 'Log in'}
                </button>
            </form>
        </AuthShell>
    );
};

export default Login;
