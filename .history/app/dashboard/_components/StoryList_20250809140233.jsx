import React from 'react'

function StoryList() {

    const [stories, setStories] = useState([]);


  return (
    <div>
      
        {stories?.length == 0? 
        
            <div>

                <Image src="/logo.png" width={100} height={100} />
            </div>
    }
    </div>
  )
}

export default StoryList