"use client"
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Loader2 } from 'lucide-react'

function StoryDetailsPage() {
  const searchParams = useSearchParams()
  const storyId = searchParams.get("storyId")

  const [story, setStory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!storyId) return

    async function fetchStoryDetails() {
      try {
        const res = await fetch(`/api/storyDetails?storyId=${storyId}`)
        if (!res.ok) {
          throw new Error("Failed to fetch story details")
        }
        const data = await res.json()
        setStory(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStoryDetails()
  }, [storyId])

  if (loading) {
    return (
      <div className='flex justify-center items-center mt-20'>
        <Loader2 className='animate-spin h-6 w-6 text-[#c9749d]' />
      </div>
    )
  }

  if (error) {
    return <p className="text-red-500 text-center mt-10">{error}</p>
  }

  if (!story) {
    return <p className="text-gray-500 text-center mt-10">No story found.</p>
  }

  return (
    <div className='max-w-4xl mx-auto px-4 py-10'>
      <img
        className="w-full h-72 object-cover rounded-lg shadow-lg mb-6"
        src={story.imageURL}
        alt={story?.content?.story?.title}
      />
      <h1 className='text-4xl font-bold text-[#c9749d] mb-4'>
        {story?.content?.story?.title}
      </h1>
      <p className='text-lg mb-2'><strong>Type:</strong> {story?.content?.story?.type}</p>
      <p className='text-lg mb-2'><strong>Age Group:</strong> {story?.content?.story?.ageGroup}</p>
      <p className='mt-4 text-gray-700 leading-relaxed'>
        {story?.content?.story?.description}
      </p>
    </div>
  )
}

export default StoryDetailsPage
