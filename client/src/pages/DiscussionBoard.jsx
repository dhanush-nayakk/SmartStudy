import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnswerCount from '../components/AnswerCount';

const formatDate = (d) =>
    new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

const DiscussionBoard = () => {
    const [discussions, setDiscussions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchDiscussions = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BACKENDURL}/api/discussions`);
                setDiscussions(res.data);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchDiscussions();
    }, []);

    return (
        <div className="max-w-3xl mx-auto pb-20">
            <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
                <div>
                    <h1 className="page-title">Discussions</h1>
                    <p className="page-lede">Questions from students, answered by students.</p>
                </div>
                <Link to="/discussions/ask" className="btn-primary">
                    <Plus className="w-4 h-4" />
                    Ask a question
                </Link>
            </div>

            {loading ? (
                <p className="status-text" role="status">Loading discussions…</p>
            ) : error ? (
                <div className="sheet px-6 py-12 text-center">
                    <p>Couldn’t load discussions. Check your connection and refresh the page.</p>
                </div>
            ) : discussions.length === 0 ? (
                <div className="sheet px-6 py-14 text-center">
                    <p className="max-w-sm mx-auto">No questions yet. If something from class didn’t make sense, ask it here.</p>
                    <Link to="/discussions/ask" className="btn-primary mt-5">Ask a question</Link>
                </div>
            ) : (
                <ul className="sheet divide-y divide-line">
                    {discussions.map((discussion) => (
                        <li key={discussion._id}>
                            <Link
                                to={`/discussions/${discussion._id}`}
                                className="group flex items-start gap-4 sm:gap-5 px-4 sm:px-6 py-5 hover:bg-paper/70 transition-colors"
                            >
                                <AnswerCount count={discussion.answers.length} />
                                <div className="min-w-0 flex-1">
                                    <h2 className="font-display font-semibold text-xl text-ink group-hover:text-pen group-hover:underline underline-offset-4 decoration-1">
                                        {discussion.title}
                                    </h2>
                                    <p className="mt-1 text-sm text-ink-soft">
                                        Asked by <span className="font-semibold text-ink">{discussion.author ? discussion.author.name : 'Unknown student'}</span> on {formatDate(discussion.createdAt)}
                                    </p>
                                    {discussion.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {discussion.tags.map((tag, index) => (
                                                <span key={index} className="tag">{tag}</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default DiscussionBoard;
