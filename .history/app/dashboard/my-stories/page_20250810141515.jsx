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
    <div>
        
        <Banner/>

        <h1>My Stories</h1>


    </div>
  )
}

export default MyStoriesPage