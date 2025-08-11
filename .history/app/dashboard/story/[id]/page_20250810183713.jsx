"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function StoryDetailsPage() {
  const { id } = useParams(); // هذا يعطيك الـ id من الرابط
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStory() {
      try {
        const res = await fetch(`/api/story/${id}`);
        if (!res.ok) throw new Error("Failed to fetch story");
        const data = await res.json();
        setStory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchStory();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!story) return <p>Story not found</p>;

  return (
    <div className="max-w-6xl mx-auto flex gap-6 py-10">
      <img
        src={story.imageURL}
        alt={story?.content?.story?.title}
        className="w-1/2 object-cover rounded-lg"
      />
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-[#c9749d]">
          {story?.content?.story?.title}
        </h1>
        <p className="mt-4">{story?.content?.story?.description}</p>
        <p className="text-sm text-gray-500 mt-2">
          Age Group: {story?.content?.story?.ageGroup}
        </p>
        <p className="text-sm text-gray-500">
          Type: {story?.content?.story?.type}
        </p>
      </div>
    </div>
  );
}
