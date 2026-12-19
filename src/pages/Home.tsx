import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Flame, Clock, Plus } from "lucide-react";
import PostCard from "../components/PostCard";
import type { Post } from "../types";

interface HomeProps {
  posts: Post[];
  onVote: (id: string, amount: number) => void;
  search: string;
}

export default function Home({
  posts,
  onVote,
  search,
}: HomeProps) {
  const [sort, setSort] = useState<"new" | "top">("new");

  const filteredPosts = useMemo(() => {
    const query = search.toLowerCase();

    const filtered = posts.filter((post) =>
      [
        post.title,
        post.content,
        post.community,
        post.author,
      ].some((value) => value.toLowerCase().includes(query))
    );

    return [...filtered].sort((a, b) => {
      if (sort === "top") return b.votes - a.votes;

      return (
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
      );
    });
  }, [posts, search, sort]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <div className="rounded-2xl bg-gradient-to-r from-orange-600 to-orange-400 p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome to Fakebook</h1>
        <p className="mt-2 text-sm text-orange-50">
          Discover communities. Share your thoughts. Start conversations.
        </p>

        <Link
          to="/create"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-orange-700 hover:bg-orange-50"
        >
          <Plus size={17} /> Create a post
        </Link>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSort("new")}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
              sort === "new"
                ? "bg-orange-100 text-orange-700"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Clock size={17} /> New
          </button>

          <button
            onClick={() => setSort("top")}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
              sort === "top"
                ? "bg-orange-100 text-orange-700"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Flame size={17} /> Top
          </button>
        </div>

        <span className="text-xs text-gray-400">
          {filteredPosts.length} posts
        </span>
      </div>

      <div className="space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onVote={onVote}
            />
          ))
        ) : (
          <div className="rounded-2xl border bg-white p-10 text-center">
            <h3 className="font-bold">No posts found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try a different search or create a new post.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}