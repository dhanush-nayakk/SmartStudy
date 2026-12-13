import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Loader2 } from 'lucide-react';
import AuthShell from '../components/AuthShell';

const Register = () => {
    const { register, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [mismatch, setMismatch] = useState(false);
    const [loading, setLoading] = useState(false);

    const { name, email, password, confirmPassword } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (mismatch) setMismatch(false);
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setMismatch(true);
            return;
        }
        setLoading(true);
        try {
            await register({ name, email, password });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) navigate('/feed');
    }, [isAuthenticated, navigate]);

    return (
        <AuthShell
            title="Create your account"
            footer={<>Already have an account? <Link to="/login" className="font-semibold text-pen hover:underline underline-offset-4">Log in</Link></>}
        >
            <form className="space-y-5" onSubmit={onSubmit}>
                <div>
                    <label htmlFor="name" className="field-label">Name</label>
                    <input id="name" name="name" type="text" autoComplete="name" required value={name} onChange={onChange} className="field" />
                </div>
                <div>
                    <label htmlFor="email" className="field-label">Email</label>
                    <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={onChange} className="field" />
                </div>
                <div>
                    <label htmlFor="password" className="field-label">Password</label>
                    <input id="password" name="password" type="password" autoComplete="new-password" required value={password} onChange={onChange} className="field" />
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="field-label">Confirm password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        value={confirmPassword}
                        onChange={onChange}
                        aria-invalid={mismatch}
                        aria-describedby={mismatch ? 'pw-error' : undefined}
                        className={`field ${mismatch ? 'border-redpen focus:border-redpen focus:ring-redpen/20' : ''}`}
                    />
                    {mismatch && (
                        <p id="pw-error" role="alert" className="mt-2 text-sm font-medium text-redpen">
                            The passwords don’t match. Type the same password in both fields.
                        </p>
                    )}
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                    {loading ? (<><Loader2 className="animate-spin w-4 h-4" />Creating account…</>) : 'Create account'}
                </button>
            </form>
        </AuthShell>
    );
};

export default Register;
