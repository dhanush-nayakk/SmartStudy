import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FileText, Upload } from 'lucide-react';

const subjects = [
    ['Computer Science', 'Computer Science'],
    ['Web Development', 'Web Development'],
    ['MERN Stack', 'MERN Stack'],
    ['DevOps', 'DevOps'],
    ['Python', 'Python'],
    ['Java', 'Java'],
    ['C++', 'C++'],
    ['Machine Learning', 'Machine Learning (ML)'],
    ['Deep Learning', 'Deep Learning (DL)'],
    ['Cloud Computing', 'Cloud Computing'],
    ['Other', 'Other'],
];

const MAX_BYTES = 10 * 1024 * 1024;

const UploadResource = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [subject, setSubject] = useState('');
    const [file, setFile] = useState(null);
    const [fileError, setFileError] = useState('');
    const [dragging, setDragging] = useState(false);
    const [loading, setLoading] = useState(false);

    const pickFile = (f) => {
        if (!f) return;
        if (f.type !== 'application/pdf') {
            setFile(null);
            setFileError('That file isn’t a PDF. Export or print it to PDF, then choose it again.');
            return;
        }
        if (f.size > MAX_BYTES) {
            setFile(null);
            setFileError('That PDF is over 10 MB. Compress it or split it into parts.');
            return;
        }
        setFileError('');
        setFile(f);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setDragging(false);
        pickFile(e.dataTransfer.files[0]);
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setFileError('Choose a PDF to upload.');
            return;
        }
        setLoading(true);

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('subject', subject);
        formData.append('file', file);

        try {
            await axios.post(`${import.meta.env.VITE_BACKENDURL}/api/resources`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            toast.success('Notes uploaded');
            navigate('/resources');
        } catch (err) {
            console.error(err);
            toast.error('Upload failed. Check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto pb-20">
            <h1 className="page-title">Upload notes</h1>
            <p className="page-lede mb-8">Share a PDF of your notes, slides or a past paper. It appears in everyone’s feed straight away.</p>

            <form onSubmit={onSubmit} className="margin-sheet space-y-6">
                <div>
                    <label htmlFor="r-title" className="field-label">Title</label>
                    <input
                        id="r-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="field"
                        placeholder="e.g. OS midterm: scheduling and paging summary"
                    />
                </div>

                <div>
                    <label htmlFor="r-desc" className="field-label">What’s in it</label>
                    <textarea
                        id="r-desc"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        rows="4"
                        className="field"
                        placeholder="Which course and lectures it covers, and anything it leaves out."
                    />
                </div>

                <div className="sm:w-1/2">
                    <label htmlFor="r-subject" className="field-label">Subject</label>
                    <select
                        id="r-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                        className="field"
                    >
                        <option value="">Choose a subject</option>
                        {subjects.map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <span className="field-label" id="file-label">PDF file <span className="field-hint">up to 10 MB</span></span>
                    <label
                        htmlFor="file-upload"
                        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={onDrop}
                        className={`flex flex-col items-center justify-center gap-2 px-6 py-8 rounded-md border-2 border-dashed text-center cursor-pointer transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-pen focus-within:outline-offset-2
                        ${dragging ? 'border-pen bg-pen/5' : fileError ? 'border-redpen/60 bg-redpen/[0.03]' : 'border-ink/25 bg-paper/50 hover:border-ink/50'}`}
                    >
                        {file ? (
                            <>
                                <FileText className="w-9 h-9 text-redpen" strokeWidth={1.5} aria-hidden="true" />
                                <span className="font-semibold text-ink break-all">{file.name}</span>
                                <span className="text-sm text-pen underline underline-offset-4">Choose a different file</span>
                            </>
                        ) : (
                            <>
                                <Upload className="w-8 h-8 text-ink-soft" strokeWidth={1.5} aria-hidden="true" />
                                <span className="text-ink">
                                    <span className="font-semibold text-pen underline underline-offset-4">Choose a PDF</span> or drop it here
                                </span>
                            </>
                        )}
                        <input
                            id="file-upload"
                            name="file"
                            type="file"
                            className="sr-only"
                            accept="application/pdf"
                            aria-labelledby="file-label"
                            aria-describedby={fileError ? 'file-error' : undefined}
                            onChange={(e) => pickFile(e.target.files[0])}
                        />
                    </label>
                    {fileError && (
                        <p id="file-error" role="alert" className="mt-2 text-sm font-medium text-redpen">{fileError}</p>
                    )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => navigate('/resources')} className="btn-quiet">
                        Cancel
                    </button>
                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? 'Uploading…' : 'Upload notes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UploadResource;
