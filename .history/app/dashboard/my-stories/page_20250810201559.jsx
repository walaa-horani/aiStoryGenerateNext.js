"use client";
import React, { useEffect, useState } from 'react';
import Banner from '../_components/Banner';
import { Loader2 } from 'lucide-react';

function MyStoriesPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // حالات البحث والفلترة
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterAgeGroup, setFilterAgeGroup] = useState('');

  useEffect(() => {
    async function fetchStories() {
      try {
        const res = await fetch('/api/my-stories');
        if (!res.ok) throw new Error('Failed to fetch stories');
        const data = await res.json();
        setStories(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchStories();
  }, []);

  // تصفية القصص حسب المدخلات
  const filteredStories = stories.filter(story => {
    // بحث بالعناوين (title/subject)
    const matchesSearch = story.storySubject.toLowerCase().includes(searchTerm.toLowerCase());

    // فلترة النوع (storyType)
    const matchesType = filterType ? story.storyType === filterType : true;

    // فلترة العمر (ageGroup)
    const matchesAge = filterAgeGroup ? story.ageGroup === filterAgeGroup : true;

    return matchesSearch && matchesType && matchesAge;
  });

  if (loading) return (
    <div className="flex justify-center items-center mt-20">
      <Loader2 className="animate-spin h-6 w-6 text-[#c9749d]" />
    </div>
  );

  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Banner />

      <h1 className="p-6 text-[#c9749d] text-4xl text-center">My Stories</h1>

      {/* inputs البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center items-center">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-full sm:w-64"
        />

        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-full sm:w-48"
        >
          <option value="">All Types</option>
          <option value="Educational">Educational</option>
          <option value="Bed Story">Bed Story</option>
          <option value="Adventure">Adventure</option>
        </select>

        <select
          value={filterAgeGroup}
          onChange={e => setFilterAgeGroup(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-full sm:w-48"
        >
          <option value="">All Age Groups</option>
          <option value="3-5">3-5</option>
          <option value="6-8">6-8</option>
          <option value="9-12">9-12</option>
        </select>
      </div>

      {/* عرض القصص */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredStories.length > 0 ? filteredStories.map(story => (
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
        )) : (
          <p className="text-center col-span-full text-gray-600 mt-10">No stories match your search criteria.</p>
        )}
      </div>
    </div>
  );
}

export default MyStoriesPage;
