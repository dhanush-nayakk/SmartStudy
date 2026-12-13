import React, { useState, useContext } from 'react';
import { FileText, Download, Bookmark, Lightbulb, Loader2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AuthContext from '../../context/AuthContext';

const formatDate = (d) =>
    new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

const ResourceCard = ({ resource }) => {
    const { user } = useContext(AuthContext);
    const [likes, setLikes] = useState(resource.likes || []);
    const [isSaved, setIsSaved] = useState(user?.savedResources?.includes(resource._id) || false);
    const [downloading, setDownloading] = useState(false);

    const isLiked = user && likes.includes(user._id);
    const author = resource.createdBy;

    const handleLike = async () => {
        if (!user) return;
        const newLikes = isLiked ? likes.filter((id) => id !== user._id) : [...likes, user._id];
        setLikes(newLikes);
        try {
            await axios.put(`${import.meta.env.VITE_BACKENDURL}/api/resources/like/${resource._id}`);
        } catch (err) {
            console.error(err);
            setLikes(resource.likes);
        }
    };

    const handleSave = async () => {
        if (!user) return;
        const next = !isSaved;
        setIsSaved(next);
        try {
            await axios.put(`${import.meta.env.VITE_BACKENDURL}/api/auth/save/${resource._id}`);
        } catch (err) {
            console.error(err);
            setIsSaved(!next);
        }
    };

    const downloadFile = async () => {
        setDownloading(true);
        try {
            const res = await axios.get(
                `${import.meta.env.VITE_BACKENDURL}/api/resources/download/${resource._id}`,
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                    responseType: 'blob',
                }
            );
            const url = window.URL.createObjectURL(res.data);
            const a = document.createElement('a');
            a.href = url;
            a.download = resource.originalFileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error(err);
            toast.error('Download failed. Check your connection and try again.');
        } finally {
            setDownloading(false);
        }
    };

    return (
        <article className="sheet flex flex-col">
            <header className="px-5 pt-5 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full border-2 border-pen text-pen flex items-center justify-center font-display font-bold text-sm shrink-0 overflow-hidden">
                        {author?.profilePicture ? (
                            <img src={author.profilePicture} alt="" className="w-full h-full object-cover" />
                        ) : (
                            author ? author.name.charAt(0).toUpperCase() : '?'
                        )}
                    </span>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{author ? author.name : 'Unknown student'}</p>
                        <p className="text-xs text-ink-soft">{formatDate(resource.createdAt)}</p>
                    </div>
                </div>
                <span className="tag shrink-0">{resource.subject}</span>
            </header>

            <div className="px-5 pt-4 pb-5 flex-1">
                <h3 className="font-display font-semibold text-xl mb-1.5">{resource.title}</h3>
                <p className="text-ink/85 text-[0.9375rem] leading-relaxed whitespace-pre-wrap">{resource.description}</p>

                <div className="mt-4 flex items-center gap-3 rounded-md border border-dashed border-ink/25 bg-paper/60 p-3">
                    <FileText className="w-8 h-8 text-redpen shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <p className="flex-1 min-w-0 text-sm font-medium text-ink truncate" title={resource.originalFileName}>
                        {resource.originalFileName || 'Untitled.pdf'}
                    </p>
                    <button onClick={downloadFile} disabled={downloading} className="btn-secondary py-1.5 px-3 text-sm shrink-0">
                        {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        Download
                    </button>
                </div>
            </div>

            <footer className="px-5 py-3 border-t border-line flex items-center justify-between">
                <button
                    onClick={handleLike}
                    aria-pressed={!!isLiked}
                    className={`inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 -ml-2.5 text-sm font-medium transition-colors ${isLiked
                        ? 'bg-marker text-ink'
                        : 'text-ink-soft hover:text-ink hover:bg-ink/5'
                        }`}
                >
                    <Lightbulb className={`w-4 h-4 ${isLiked ? 'fill-ink/15' : ''}`} />
                    <span>Helpful{likes.length > 0 && <span className="tabular-nums"> ({likes.length})</span>}</span>
                </button>

                <button
                    onClick={handleSave}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Remove from saved' : 'Save'}
                    title={isSaved ? 'Remove from saved' : 'Save'}
                    className={`p-2 -mr-2 rounded-md transition-colors ${isSaved ? 'text-pen' : 'text-ink-soft hover:text-ink hover:bg-ink/5'}`}
                >
                    <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
            </footer>
        </article>
    );
};

export default ResourceCard;
