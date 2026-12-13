import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';

const formatDate = (d) =>
    new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

const Initial = ({ name }) => (
    <span className="w-9 h-9 rounded-full border-2 border-pen text-pen flex items-center justify-center font-display font-bold text-sm shrink-0">
        {name ? name.charAt(0).toUpperCase() : '?'}
    </span>
);

const QuestionDetail = () => {
    const { id } = useParams();
    const [discussion, setDiscussion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [answerText, setAnswerText] = useState('');
    const [posting, setPosting] = useState(false);

    useEffect(() => {
        const fetchDiscussion = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BACKENDURL}/api/discussions/${id}`);
                setDiscussion(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDiscussion();
    }, [id]);

    const handleAnswerSubmit = async (e) => {
        e.preventDefault();
        setPosting(true);
        try {
            const res = await axios.post(`${import.meta.env.VITE_BACKENDURL}/api/discussions/answer/${id}`, { text: answerText });
            setDiscussion({ ...discussion, answers: res.data });
            setAnswerText('');
            toast.success('Answer posted');
        } catch (err) {
            console.error(err);
            toast.error('Couldn’t post your answer. Try again in a moment.');
        } finally {
            setPosting(false);
        }
    };

    if (loading) return <p className="status-text" role="status">Loading question…</p>;
    if (!discussion) {
        return (
            <div className="sheet max-w-xl mx-auto px-6 py-14 text-center">
                <p>This question doesn’t exist or was removed.</p>
                <Link to="/discussions" className="btn-secondary mt-5">Back to discussions</Link>
            </div>
        );
    }

    const count = discussion.answers.length;

    return (
        <div className="max-w-3xl mx-auto pb-20">
            <Link to="/discussions" className="inline-flex items-center gap-1.5 text-sm font-medium text-pen hover:underline underline-offset-4 mb-6">
                <ArrowLeft className="w-4 h-4" />
                All discussions
            </Link>

            <article className="sheet px-6 py-7 sm:px-8 sm:py-8">
                <h1 className="page-title">{discussion.title}</h1>
                <div className="flex items-center gap-3 mt-4">
                    <Initial name={discussion.author?.name} />
                    <p className="text-sm text-ink-soft">
                        Asked by <span className="font-semibold text-ink">{discussion.author ? discussion.author.name : 'Unknown student'}</span> on {formatDate(discussion.createdAt)}
                    </p>
                </div>
                <p className="mt-6 text-[1.0625rem] leading-relaxed whitespace-pre-wrap max-w-prose">{discussion.content}</p>
                {discussion.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-6">
                        {discussion.tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>
                )}
            </article>

            <section className="mt-10" aria-labelledby="answers-heading">
                <h2 id="answers-heading" className="font-display font-bold text-2xl mb-4">
                    {count === 0 ? 'No answers yet' : `${count} ${count === 1 ? 'answer' : 'answers'}`}
                </h2>

                {count === 0 ? (
                    <p className="text-ink-soft">Be the first to answer. Even a partial answer or a pointer to the right lecture helps.</p>
                ) : (
                    <ol className="sheet divide-y divide-line">
                        {discussion.answers.map((answer, index) => {
                            const name = answer.author?.name || answer.name || 'Unknown student';
                            return (
                                <li key={answer._id || index} className="flex items-start gap-4 px-5 py-5 sm:px-6">
                                    <Initial name={name} />
                                    <div className="min-w-0">
                                        <p className="text-sm">
                                            <span className="font-semibold">{name}</span>
                                            <span className="text-ink-soft"> answered {formatDate(answer.createdAt)}</span>
                                        </p>
                                        <p className="mt-1.5 leading-relaxed whitespace-pre-wrap">{answer.text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                )}
            </section>

            <section className="mt-10" aria-labelledby="your-answer">
                <form onSubmit={handleAnswerSubmit} className="margin-sheet">
                    <h2 id="your-answer" className="font-display font-bold text-2xl mb-4">Your answer</h2>
                    <label htmlFor="answer-text" className="sr-only">Your answer</label>
                    <textarea
                        id="answer-text"
                        rows="5"
                        className="field"
                        placeholder="Explain it the way you’d explain it to a classmate."
                        value={answerText}
                        onChange={(e) => setAnswerText(e.target.value)}
                        required
                    />
                    <div className="flex justify-end mt-4">
                        <button type="submit" disabled={posting} className="btn-primary">
                            {posting ? 'Posting…' : 'Post answer'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default QuestionDetail;
