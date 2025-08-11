"use client"
import React, { useEffect, useState } from 'react'
import Banner from '../_components/Banner'
import { Loader2 } from 'lucide-react';

function MyStoriesPage() {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchStories() {
            try {
                const res = await fetch("/api/my-stories");
                if (!res.ok) {
                    throw new Error('Failed to fetch stories');
                }
                const data = await res.json();
                setStories(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false); // مهم جدًا تحطها عشان يوقف الـ Loading
            }
        }

        fetchStories();
    }, []);

    if (loading) {
        return (
            <div className='flex justify-center items-center mt-20'>
                <Loader2 className='animate-spin h-6 w-6 text-[#c9749d]' />
            </div>
        );
    }

    if (error) {
        return <div className='text-red-500 text-center mt-10'>{error}</div>;
    }

    return (
        <div className='max-w-6xl mx-auto px-4 py-10'>
            <Banner />
            <h1 className='p-6 text-[#c9749d] text-4xl'>My Stories</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
                {stories.map((story) => (
                    <div key={story.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <img className="w-full h-48 object-cover" src={story.imageURL} alt={story?.content?.story?.title} />

                        <div className="p-4">
                            <h2 className="text-xl text-[#c9749d] font-semibold mb-2 truncate">
                                {story?.content?.story?.title}
                            </h2>
                            <strong className='mt-2 text-lg'>{story?.content?.story?.type}</strong>
                            <small className='text-grey-400 block'>{story?.content?.story?.ageGroup}</small>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyStoriesPage;
