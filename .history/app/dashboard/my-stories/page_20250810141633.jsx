import React, { useEffect } from 'react'
import Banner from '../_components/Banner'

function MyStoriesPage() {
    const [stories, setStories] = useState([]);

    useEffect(()=>{
        async function fetchStories(){
          try {
            const res = await fetch("/api/my-stories")
             if (!res.ok) {
          throw new Error('Failed to fetch stories');
        }
        const data = await res.json();
        setStories(data.stories);
          } catch (error) {
             setError(error.message);

          }
        }

        fetchStories();
    }, [])
  return (
    <div className='max-w-6xl mx-auto px-4 py-10'>
        
        <Banner/>

        <h1>My Stories</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
          {stories?.map((story)=>(
            <div className='className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"'>

            </div>
          ))}
        </div>
         
    </div>
  )
}

export default MyStoriesPage