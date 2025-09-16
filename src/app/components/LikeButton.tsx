"use client";

import { useState } from 'react';

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <button
      onClick={handleLike}
      className="mt-4 px-4 py-2 bg-pastel-rosa text-white rounded-full hover:bg-pink-400 transition-colors"
    >
      Curtir ({likes})
    </button>
  );
}