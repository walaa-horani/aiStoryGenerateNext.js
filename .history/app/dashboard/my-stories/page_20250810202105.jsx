"use client"
import React, { useEffect, useState } from 'react'
import Banner from '../_components/Banner'
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

function MyStoriesPage() {
    const [stories, setStories] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error, setError] = useState(null);

    // حالات البحث والفلترة
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('');
    const [filterAgeGroup, setFilterAgeGroup] = useState('');

    useEffect(()=>{
        async function fetchStories(){
          try {
            const res = await fetch("/api/my-stories")
            if (!res.ok) {
              throw new Error('Failed to fetch stories');
            }
            const data = await res.json();
            setStories(data);
          } catch (error) {
             setError(error.message);
          } finally {
            setLoading(false);
          }
        }

        fetchStories();
    }, [])

    // فلترة القصص حسب البحث والفلترات
    const filteredStories = stories.filter(story => {
      const matchesSearch = story.storySubject.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType ? story.storyType === filterType : true;
      const matchesAge = filterAgeGroup ? story.ageGroup === filterAgeGroup : true;
      return matchesSearch && matchesType && matchesAge;
    });

    if (loading){
        return(
          <div className='flex justify-center items-center mt-20'>
            <Loader2 className='animate-spin h-6 w-6 text-[#c9749d]'/>
          </div>
        )
        
    }

    if (error) return (
      <p className="text-center mt-10 text-red-500">{error}</p>
    )
     
  return (
    <div className='max-w-6xl mx-auto px-4 py-10'>
        
        <Banner/>

        <h1 className='p-6 text-[#c9749d] text-4xl text-center'>My Stories</h1>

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
            <option value="3-5 Years">3-5 Years</option>
            <option value="6-8 Years">6-8 Years</option>
            <option value="9-12 Years">9-12 Years</option>
          </select>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
          {filteredStories.length > 0 ? filteredStories.map((story) => (
           <Link href={`/dashboard/story/${story.storyId}`} key={story.storyId}>
             <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                <img className="w-full h-48 object-cover" src={story.imageURL}/>

                <div className="p-4">
                    <h2 className="text-xl text-[#c9749d] font-semibold mb-2 truncate">{story?.content?.story?.title}</h2>
                    <strong className='mt-2 text-lg'>{story?.content?.story?.type}</strong>
                    <small className='text-gray-400 block'>{story?.content?.story?.ageGroup}</small>
                </div>
            </div>
            </Link>
          )) : (
            <p className="text-center col-span-full text-gray-600 mt-10">No stories match your search criteria.</p>
          )}
        </div>
         
    </div>
  )
}

export default MyStoriesPage
