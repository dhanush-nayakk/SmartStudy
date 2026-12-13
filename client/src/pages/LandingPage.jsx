import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Lightbulb } from 'lucide-react';
import Logo from '../components/Logo';
import AnswerCount from '../components/AnswerCount';

// Illustrative sheets for the hero: what the feed actually looks like.
const Handout = ({ subject, title, file, helpful, author, style }) => (
    <div className="desk-sheet sheet shadow-lifted p-5 w-full max-w-[22rem]" style={style}>
        <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-ink-soft">{author}</span>
            <span className="tag">{subject}</span>
        </div>
        <p className="font-display font-semibold text-lg leading-snug mt-3">{title}</p>
        <div className="mt-3 flex items-center gap-2.5 rounded-md border border-dashed border-ink/25 bg-paper/60 px-3 py-2">
            <FileText className="w-5 h-5 text-redpen shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-sm truncate">{file}</span>
        </div>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-marker px-2 py-1 text-sm font-medium">
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            Helpful ({helpful})
        </span>
    </div>
);

const uses = [
    {
        title: 'Share what you wrote',
        body: 'Upload a PDF of your notes, slides or a past paper and file it under its subject. It shows up in everyone’s feed straight away.',
    },
    {
        title: 'Ask before the exam',
        body: 'Post the thing you’re stuck on to the discussion board. Classmates who’ve worked it out answer underneath.',
    },
    {
        title: 'Keep what helped',
        body: 'Bookmark the notes that made it click. Your Saved list is there the night before the exam.',
    },
];

const subjects = ['Computer Science', 'Web Development', 'MERN Stack', 'DevOps', 'Python', 'Java', 'C++', 'Machine Learning', 'Deep Learning', 'Cloud Computing'];

const LandingPage = () => {
    return (
        <div className="min-h-screen grid-paper flex flex-col">
            <nav className="bg-sheet/90 backdrop-blur border-b border-line sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <Link to="/" aria-label="SmartStudy home"><Logo /></Link>
                    <div className="flex items-center gap-2">
                        <Link to="/login" className="btn-quiet">Log in</Link>
                        <Link to="/register" className="btn-primary hidden sm:inline-flex">Create account</Link>
                    </div>
                </div>
            </nav>

            <header className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-14 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-10 items-center">
                <div>
                    <h1 className="font-display font-bold text-ink text-[2.75rem] sm:text-[3.5rem] lg:text-[4.25rem] leading-[1.02] tracking-[-0.01em] max-w-[13ch]">
                        Lecture notes, shared by the people in the lecture.
                    </h1>
                    <p className="mt-6 text-lg text-ink/85 max-w-[34rem] leading-relaxed">
                        SmartStudy is where students upload the notes they took, find the ones they missed, and ask the class when something doesn’t make sense.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link to="/register" className="btn-primary px-5 py-2.5 text-base">Create a free account</Link>
                        <Link to="/login" className="btn-secondary px-5 py-2.5 text-base">Log in</Link>
                    </div>
                </div>

                {/* The desk */}
                <div className="relative flex flex-col items-center gap-5 lg:block lg:h-[30rem]" aria-hidden="true">
                    <div className="lg:absolute lg:top-0 lg:left-0 w-full max-w-[22rem]">
                        <Handout
                            author="Aarav M."
                            subject="Machine Learning"
                            title="Backprop, worked through by hand"
                            file="ml-week6-backprop.pdf"
                            helpful={42}
                            style={{ '--tilt': '-3deg', '--from-x': '-12px', '--delay': '150ms' }}
                        />
                    </div>

                    <div
                        className="desk-sheet sheet shadow-lifted w-full max-w-[20rem] p-5 flex gap-4 lg:absolute lg:top-[9.5rem] lg:right-0 z-10"
                        style={{ '--tilt': '2.5deg', '--from-x': '14px', '--delay': '420ms' }}
                    >
                        <AnswerCount count={4} />
                        <div>
                            <p className="font-display font-semibold text-lg leading-snug">Why does my useEffect run twice in dev?</p>
                            <p className="mt-2 text-sm text-ink-soft">Asked by Mei L.</p>
                        </div>
                    </div>

                    <div className="lg:absolute lg:bottom-0 lg:left-10 w-full max-w-[22rem]">
                        <Handout
                            author="Daniel O."
                            subject="Computer Science"
                            title="OS midterm: scheduling and paging summary"
                            file="os-midterm-summary.pdf"
                            helpful={31}
                            style={{ '--tilt': '-0.75deg', '--from-x': '-8px', '--delay': '690ms' }}
                        />
                    </div>
                </div>
            </header>

            <section className="bg-sheet border-y border-line" aria-labelledby="uses-heading">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
                    <div>
                        <h2 id="uses-heading" className="font-display font-bold text-[2rem] leading-tight max-w-[14ch]">
                            How classmates use it
                        </h2>
                        <p className="mt-4 text-ink-soft max-w-sm">
                            Notes are filed by subject: {subjects.join(', ')}.
                        </p>
                    </div>
                    <dl className="relative border-t border-line">
                        <span className="absolute top-0 bottom-0 left-0 w-[2px] bg-redpen/75 hidden sm:block" aria-hidden="true" />
                        {uses.map((u) => (
                            <div key={u.title} className="grid sm:grid-cols-[13rem_1fr] gap-2 sm:gap-8 py-6 sm:pl-6 border-b border-line">
                                <dt className="font-display font-semibold text-xl">{u.title}</dt>
                                <dd className="text-ink/85 leading-relaxed max-w-prose">{u.body}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-16 lg:py-20 flex flex-wrap items-center justify-between gap-6">
                <p className="font-display font-semibold text-2xl sm:text-[1.75rem] max-w-[28ch] leading-snug">
                    Someone in your class already has the notes you need.
                </p>
                <Link to="/register" className="btn-primary px-5 py-2.5 text-base">Create a free account</Link>
            </section>

            <footer className="mt-auto bg-sheet border-t border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-ink-soft">
                    <Logo />
                    <ul className="flex flex-wrap gap-6">
                        <li><Link to="/resources" className="hover:text-ink">Library</Link></li>
                        <li><Link to="/discussions" className="hover:text-ink">Discussions</Link></li>
                        <li><Link to="/login" className="hover:text-ink">Log in</Link></li>
                    </ul>
                    <p>&copy; {new Date().getFullYear()} SmartStudy</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
