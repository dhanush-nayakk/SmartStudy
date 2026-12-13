import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResourceCard from '../components/Resources/ResourceCard';

const copy = {
    feed: {
        title: 'Feed',
        lede: 'The newest notes from everyone, most recent first.',
        empty: 'Nothing here yet. Upload the first set of notes and your classmates will see it here.',
    },
    grid: {
        title: 'Library',
        lede: 'Every resource shared on SmartStudy.',
        empty: 'The library is empty. Upload the first set of notes to start it.',
    },
    saved: {
        title: 'Saved',
        lede: 'Resources you bookmarked, kept in one place.',
        empty: 'You haven’t saved anything. Use the bookmark on any resource to keep it here.',
    },
};

const ResourceFeed = ({ mode = 'grid' }) => {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchResources = async () => {
            setLoading(true);
            setError(false);
            try {
                const url = mode === 'saved'
                    ? `${import.meta.env.VITE_BACKENDURL}/api/resources/saved`
                    : `${import.meta.env.VITE_BACKENDURL}/api/resources`;
                const res = await axios.get(url);
                setResources(res.data);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchResources();
    }, [mode]);

    const text = copy[mode] || copy.grid;
    const isColumn = mode === 'feed' || mode === 'saved';

    return (
        <div className={isColumn ? 'max-w-2xl mx-auto pb-20' : 'pb-20'}>
            <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
                <div>
                    <h1 className="page-title">{text.title}</h1>
                    <p className="page-lede">{text.lede}</p>
                </div>
                {mode === 'grid' && (
                    <Link to="/resources/create" className="btn-primary">
                        <Plus className="w-4 h-4" />
                        Upload notes
                    </Link>
                )}
            </div>

            {loading ? (
                <p className="status-text" role="status">Loading resources…</p>
            ) : error ? (
                <div className="sheet px-6 py-12 text-center">
                    <p className="text-ink">Couldn’t load resources. Check your connection and refresh the page.</p>
                </div>
            ) : resources.length === 0 ? (
                <div className="sheet px-6 py-14 text-center">
                    <p className="text-ink max-w-sm mx-auto">{text.empty}</p>
                    <Link
                        to={mode === 'saved' ? '/resources' : '/resources/create'}
                        className={`${mode === 'saved' ? 'btn-secondary' : 'btn-primary'} mt-5`}
                    >
                        {mode === 'saved' ? 'Browse the library' : 'Upload notes'}
                    </Link>
                </div>
            ) : (
                <div className={isColumn ? 'space-y-6' : 'grid gap-6 md:grid-cols-2'}>
                    {resources.map((resource) => (
                        <ResourceCard key={resource._id} resource={resource} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ResourceFeed;
