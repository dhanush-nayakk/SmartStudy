import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const AskQuestion = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: '', content: '', tags: '' });
    const [posting, setPosting] = useState(false);

    const { title, content, tags } = formData;
    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setPosting(true);
        try {
            const tagArray = tags.split(',').map((tag) => tag.trim()).filter((tag) => tag !== '');
            await axios.post(`${import.meta.env.VITE_BACKENDURL}/api/discussions`, { title, content, tags: tagArray });
            toast.success('Question posted');
            navigate('/discussions');
        } catch (err) {
            console.error(err);
            toast.error('Couldn’t post your question. Try again in a moment.');
        } finally {
            setPosting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto pb-20">
            <h1 className="page-title">Ask a question</h1>
            <p className="page-lede mb-8">Say what you’re stuck on and what you’ve already tried. Specific questions get answered faster.</p>

            <form onSubmit={onSubmit} className="margin-sheet space-y-6">
                <div>
                    <label htmlFor="q-title" className="field-label">Question</label>
                    <input
                        id="q-title"
                        type="text"
                        name="title"
                        value={title}
                        onChange={onChange}
                        required
                        className="field"
                        placeholder="e.g. Why does useEffect run twice in development?"
                    />
                </div>

                <div>
                    <label htmlFor="q-content" className="field-label">Details</label>
                    <textarea
                        id="q-content"
                        name="content"
                        value={content}
                        onChange={onChange}
                        required
                        rows="7"
                        className="field"
                        placeholder="Include the code, formula or lecture slide you’re looking at."
                    />
                </div>

                <div>
                    <label htmlFor="q-tags" className="field-label">
                        Tags <span className="field-hint">separate with commas</span>
                    </label>
                    <input
                        id="q-tags"
                        type="text"
                        name="tags"
                        value={tags}
                        onChange={onChange}
                        className="field"
                        placeholder="react, hooks"
                    />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => navigate('/discussions')} className="btn-quiet">
                        Cancel
                    </button>
                    <button type="submit" disabled={posting} className="btn-primary">
                        {posting ? 'Posting…' : 'Post question'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AskQuestion;
