import React from 'react'

function StoryList() {

    const [stories, setStories] = useState([]);


  return (
    <div>
        <h2>All Stories</h2>
        {stories?.length == 0? 
        
            <div>

                <Image src="/logo.png" width={100} height={100} />
                <p className="text-gray-500">No stories found</p>
                <Link href="/create-story" className="text-purple-500 hover:underline">
                    Create a New Story
                </Link>
             </div>
      :
    <div>
            list of stories
    </div>}
    </div>
  )
}

export default StoryList