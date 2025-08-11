'use client';

import { useEffect, useState } from 'react';

export default function MyStoriesPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchStories() {
      try {
        const res = await fetch('/api/my-stories');
        if (!res.ok) {
          throw new Error('Failed to fetch stories');
        }
        const data = await res.json();
        setStories(data.stories);
      } catch (err) {
        setError(err.message);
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
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">My Stories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {stories.map((story) => (
          <div key={story.storyId} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={story.imageURL || '/placeholder-image.png'}
              alt={story.storySubject}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2 truncate">{story.storySubject}</h2>
              <p className="text-sm text-gray-600 mb-1 truncate">{story.storyType} | Age: {story.ageGroup}</p>
              {story.content?.story?.description && (
                <p className="text-gray-700 text-sm line-clamp-3">{story.content.story.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
