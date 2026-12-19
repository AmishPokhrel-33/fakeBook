import { Link } from "react-router-dom";
import { CalendarDays, Users } from "lucide-react";
import type { Post } from "../types";
import PostCard from "../components/PostCard";

interface ProfileProps {
  posts: Post[];
  joined: string[];
  onVote: (id: string, amount: number) => void;
}

export default function Profile({
  posts,
  joined,
  onVote,
}: ProfileProps) {
  const myPosts = posts.filter((post) => post.author === "You");

  return (
    <div className="mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="h-32 bg-gradient-to-r from-orange-600 to-orange-300" />

        <div className="px-6 pb-6">
          <img
            src="https://i.pravatar.cc/120?img=12"
            alt="Your profile"
            className="-mt-12 h-24 w-24 rounded-full border-4 border-white"
          />

          <h1 className="mt-3 text-2xl font-bold">You</h1>
          <p className="text-sm text-gray-500">@you</p>

          <p className="mt-3 text-sm text-gray-600">
            Welcome to my Fakebook profile!
          </p>

          <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <CalendarDays size={17} /> Joined Fakebook
            </span>

            <span className="flex items-center gap-2">
              <Users size={17} /> {joined.length} communities
            </span>
          </div>
        </div>
      </div>

      <div className="my-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border bg-white p-5">
          <p className="text-sm text-gray-500">Posts</p>
          <p className="mt-1 text-2xl font-bold">{myPosts.length}</p>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <p className="text-sm text-gray-500">Communities</p>
          <p className="mt-1 text-2xl font-bold">{joined.length}</p>
        </div>
      </div>

      <h2 className="mb-4 text-lg font-bold">Your Posts</h2>

      <div className="space-y-4">
        {myPosts.length ? (
          myPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onVote={onVote}
            />
          ))
        ) : (
          <div className="rounded-2xl border bg-white p-8 text-center">
            <p className="text-gray-500">You haven't created any posts.</p>
            <Link
              to="/create"
              className="mt-3 inline-block font-semibold text-orange-600"
            >
              Create your first post
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}