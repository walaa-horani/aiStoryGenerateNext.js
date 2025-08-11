import React, { useState } from 'react'

function StoryForm() {

    const [storySubject, setStorySubject] = useState('');
    const [storyType, setStoryType] = useState('');
    const [ageGroup, setAgeGroup] = useState('');
    const [loading, setLoading] = useState(false);

  return (
    <div className='min-h-screen p-10 bg-gray-100'>
      <h1 className="text-3xl font-bold text-[#c9749d] mb-6">
        Create Your Magical Story
      </h1>

    </div>
  )
}

export default StoryForm