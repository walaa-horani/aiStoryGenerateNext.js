"use client"
import React, { useEffect, useState } from 'react'
import Banner from '../_components/Banner'

function MyStoriesPage() {
  const [stories, setStories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStories() {
      try {
        const res = await fetch("/api/my-stories");
        if (!res.ok) {
          throw new Error('Failed to fetch stories');
        }
        const data = await res.json();
        // لو API ترجع مصفوفة مباشرة:
        setStories(data);
        setError(null);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStories();
  }, []);

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading your stories...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!stories.length) return <p className="text-center mt-10 text-gray-600">You have no stories yet.</p>;

  return (
    <div className='max-w-6xl mx-auto px-4 py-10'>
      <Banner />
      <h1 className="text-3xl font-bold mb-8 text-center">My Stories</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
        {stories.map((story) => (
          <div key={story.storyId} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img className="w-full h-48 object-cover" src={story.imageURL} alt={story.storySubject} />
            <div className="p-4">
              <h2 className="text-xl text-[#c9749d] font-semibold mb-2 truncate">{story.storySubject}</h2>
              <strong className='mt-2 text-lg'>{story.storyType}</strong>
              <small className='text-gray-500 block mb-2'>{story.ageGroup}</small>
              <p>{story?.content?.story?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyStoriesPage;
