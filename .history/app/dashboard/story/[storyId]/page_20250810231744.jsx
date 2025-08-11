// ...existing imports...
"use client"
import React, { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useParams } from 'next/navigation'

function StoryDetailsPage() {
  const { storyId } = useParams()
  const [story, setStory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [suggestions, setSuggestions] = useState([])
  const [suggestLoading, setSuggestLoading] = useState(false)

  useEffect(() => {
    async function fetchStoryDetails() {
      try {
        const res = await fetch(`/api/storyDetails?storyId=${storyId}`)
        if (!res.ok) throw new Error("Failed to fetch story details")
        const data = await res.json()
        setStory(data)
      } catch (error) {
        console.error("error fetching story", error)
      }
      setLoading(false)
    }
    fetchStoryDetails()
  }, [storyId])

  // Fetch suggestions when story is loaded
  useEffect(() => {
    if (!story?.storyType || !story?.ageGroup) return
    async function fetchSuggestions() {
      setSuggestLoading(true)
      try {
        const res = await fetch("/api/suggest-stories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            storyType: story.storyType,
            ageGroup: story.ageGroup,
          }),
        })
        const data = await res.json()
        setSuggestions(data.suggestions || [])
      } catch (err) {
        setSuggestions([])
      }
      setSuggestLoading(false)
    }
    fetchSuggestions()
  }, [story])

  if (loading) {
    return (
      <div className='flex justify-center items-center mt-20'>
        <Loader2 className='animate-spin h-6 w-6 text-[#c9749d]' />
      </div>
    )
  }

  return (
    <>
      {/* ...existing story details and chapters code... */}

      {/* Suggestions Card */}
      <div className="max-w-2xl mx-auto mt-12 px-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border border-purple-200">
          <h2 className="text-2xl font-semibold mb-4 text-[#c9749d] text-center">
            You may also like these story ideas
          </h2>
          {suggestLoading ? (
            <div className="flex justify-center py-6">
              <Loader2 className="animate-spin h-6 w-6 text-[#c9749d]" />
            </div>
          ) : (
            <ul className="space-y-4">
              {suggestions.map((s, idx) => (
                <li key={idx} className="border rounded p-4 bg-purple-50 shadow">
                  <strong className="text-lg text-[#a4597f]">{s.title}</strong>
                  <p className="text-gray-700">{s.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}

export default StoryDetailsPage