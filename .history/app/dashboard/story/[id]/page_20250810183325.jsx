"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function StoryDetailsPage() {
  const { id } = useParams();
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin h-6 w-6 text-[#c9749d]" />
      </div>
    );
  }

  if (!story) {
    return <p className="text-center mt-20">Story not found.</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
      {/* الصورة */}
      <div>
        <img
          src={story.imageURL}
          alt={story?.content?.story?.title}
          className="w-full h-full object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* المحتوى */}
      <div>
        <h1 className="text-4xl text-[#c9749d] font-bold mb-4">
          {story?.content?.story?.title}
        </h1>
        <p className="text-lg text-gray-700 mb-2">
          النوع: {story?.content?.story?.type}
        </p>
        <p className="text-lg text-gray-500 mb-4">
          الفئة العمرية: {story?.content?.story?.ageGroup}
        </p>
        <p className="text-gray-600 leading-relaxed">
          {story?.content?.story?.description}
        </p>
      </div>
    </div>
  );
}
