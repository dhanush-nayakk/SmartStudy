import React, { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Pencil } from 'lucide-react';

const Profile = () => {
    const { user, loadUser } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', bio: '', major: '' });

    const resetForm = () => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                bio: user.bio || '',
                major: user.major || '',
            });
        }
    };

    useEffect(resetForm, [user]);

    const { name, email, bio, major } = formData;
    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.put(
                `${import.meta.env.VITE_BACKENDURL}/api/auth/profile`,
                { name, bio, major },
                { headers: { 'Content-Type': 'application/json' } }
            );
            await loadUser();
            toast.success('Profile saved');
            setIsEditing(false);
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.msg || 'Couldn’t save your profile. Try again in a moment.');
        } finally {
            setSaving(false);
        }
    };

    const cancelEdit = () => {
        resetForm();
        setIsEditing(false);
    };

    return (
        <div className="max-w-3xl mx-auto pb-20">
            <div className="sheet px-6 py-7 sm:px-8 sm:py-8">
                <div className="flex flex-wrap items-center gap-5">
                    <span className="w-20 h-20 rounded-full border-[3px] border-pen text-pen flex items-center justify-center font-display font-bold text-4xl shrink-0">
                        {name ? name.charAt(0).toUpperCase() : '?'}
                    </span>
                    <div className="flex-1 min-w-0">
                        <h1 className="page-title truncate">{user?.name || 'Your profile'}</h1>
                        <p className="text-ink-soft">{user?.major || 'No major added yet'}</p>
                    </div>
                    {!isEditing && (
                        <button onClick={() => setIsEditing(true)} className="btn-secondary">
                            <Pencil className="w-4 h-4" />
                            Edit profile
                        </button>
                    )}
                </div>

                {!isEditing && (
                    <dl className="mt-8 pt-6 border-t border-line grid gap-6 sm:grid-cols-2">
                        <div>
                            <dt className="text-sm text-ink-soft">Email</dt>
                            <dd className="mt-0.5 font-medium break-all">{email}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-ink-soft">Major</dt>
                            <dd className="mt-0.5 font-medium">{major || 'Not added'}</dd>
                        </div>
                        <div className="sm:col-span-2">
                            <dt className="text-sm text-ink-soft">Bio</dt>
                            <dd className="mt-0.5 whitespace-pre-wrap max-w-prose">
                                {bio || <span className="text-ink-soft">Tell classmates what you study and what you can help with. Use Edit profile to add a bio.</span>}
                            </dd>
                        </div>
                    </dl>
                )}
            </div>

            {isEditing && (
                <form onSubmit={onSubmit} className="margin-sheet mt-6 space-y-6">
                    <h2 className="font-display font-bold text-2xl">Edit profile</h2>
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label htmlFor="p-name" className="field-label">Name</label>
                            <input id="p-name" type="text" name="name" value={name} onChange={onChange} required className="field" />
                        </div>
                        <div>
                            <label htmlFor="p-major" className="field-label">Major</label>
                            <input
                                id="p-major"
                                type="text"
                                name="major"
                                value={major}
                                onChange={onChange}
                                placeholder="e.g. Computer Science"
                                className="field"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="p-email" className="field-label">
                                Email <span className="field-hint">can’t be changed</span>
                            </label>
                            <input id="p-email" type="email" value={email} disabled className="field cursor-not-allowed" />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="p-bio" className="field-label">Bio</label>
                            <textarea
                                id="p-bio"
                                name="bio"
                                value={bio}
                                onChange={onChange}
                                rows="4"
                                placeholder="Year, courses you’re taking, topics you can help with."
                                className="field"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={cancelEdit} className="btn-quiet">Cancel</button>
                        <button type="submit" disabled={saving} className="btn-primary">
                            {saving ? 'Saving…' : 'Save profile'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default Profile;
