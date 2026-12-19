import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Community, Post } from "../types";

interface CreatePostProps {
  communities: Community[];
  onCreate: (post: Post) => void;
}

export default function CreatePost({
  communities,
  onCreate,
}: CreatePostProps) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [community, setCommunity] = useState(
    communities[0]?.name || ""
  );
  const [image, setImage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !community) return;

    const newPost: Post = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      community,
      author: "You",
      avatar: "https://i.pravatar.cc/100?img=12",
      image: image.trim(),
      votes: 1,
      comments: [],
      createdAt: new Date().toISOString(),
    };

    onCreate(newPost);
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Create a post</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Choose community
          </label>

          <select
            value={community}
            onChange={(e) => setCommunity(e.target.value)}
            required
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-orange-500"
          >
            {communities.map((item) => (
              <option key={item.name} value={item.name}>
                c/{item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Post title
          </label>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={200}
            placeholder="Give your post an interesting title..."
            className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Description
          </label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={7}
            placeholder="Write something..."
            className="w-full resize-y rounded-xl border border-gray-200 p-3 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Image URL (optional)
          </label>

          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/image.jpg"
            type="url"
            className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-orange-500"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-orange-600 py-3 font-bold text-white hover:bg-orange-700"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
}