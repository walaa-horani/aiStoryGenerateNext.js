"use client";
import React, { useState } from "react";

function StoryForm() {
  const storyTypes = [
    { title: "Story Book", image: "/storybook.png" },
    { title: "Bed Story", image: "/bedstory.png" },
    { title: "Educational", image: "/educational.png" },
  ];

  const [selectedType, setSelectedType] = useState(storyTypes[0].title);
  const [storySubject, setStorySubject] = useState("");

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-3xl font-bold text-[#c9749d] mb-6">
        Create Your Magical Story
      </h1>

      {/* Subject Input */}
      <div className="mb-6">
        <label className="block text-lg mb-2">
          Write the subject of the story
        </label>
        <textarea
          value={storySubject}
          onChange={(e) => setStorySubject(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Story Type Selection */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">1. Story Type</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {storyTypes.map((type) => (
            <div
              key={type.title}
              onClick={() => setSelectedType(type.title)}
              className={`p-4 border rounded cursor-pointer flex flex-col items-center 
                ${
                  selectedType === type.title
                    ? "border-pink-500 bg-pink-100"
                    : "border-gray-300"
                }`}
            >
              <img
                src={type.image}
                alt={type.title}
                className="w-100 h-100 object-contain mb-2"
              />
              <span className="font-medium">{type.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StoryForm;
