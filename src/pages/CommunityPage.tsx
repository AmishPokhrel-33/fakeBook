import { Link, useParams } from "react-router-dom";
import type { Community, Post } from "../types";
import PostCard from "../components/PostCard";

interface CommunityPageProps {
  communities: Community[];
  posts: Post[];
  joined: string[];
  onJoin: (name: string) => void;
  onVote: (id: string, amount: number) => void;
}

export default function CommunityPage({
  communities,
  posts,
  joined,
  onJoin,
  onVote,
}: CommunityPageProps) {
  const { name } = useParams<{ name: string }>();

  const community = communities.find(
    (item) => item.name === name
  );

  const communityPosts = posts.filter(
    (post) => post.community === name
  );

  if (!community) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <h2 className="text-xl font-bold">Community not found</h2>
        <Link to="/communities" className="mt-3 inline-block text-orange-600">
          Explore communities
        </Link>
      </div>
    );
  }

  const isJoined = joined.includes(community.name);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-2xl font-bold text-orange-700">
            {community.name[0].toUpperCase()}
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              c/{community.name}
            </h1>
            <p className="text-sm text-gray-500">
              {community.members.toLocaleString()} members
            </p>
          </div>
        </div>

        <p className="mt-4 text-gray-600">
          {community.description}
        </p>

        <div className="mt-5 flex gap-3">
          <button
            onClick={() => onJoin(community.name)}
            className={`rounded-full px-5 py-2 text-sm font-bold ${
              isJoined
                ? "border border-gray-200 text-gray-600"
                : "bg-orange-600 text-white"
            }`}
          >
            {isJoined ? "Joined" : "Join"}
          </button>

          <Link
            to="/create"
            className="rounded-full border border-gray-200 px-5 py-2 text-sm font-bold hover:bg-gray-100"
          >
            Create Post
          </Link>
        </div>
      </div>

      <h2 className="my-5 text-lg font-bold">Community Posts</h2>

      <div className="space-y-4">
        {communityPosts.length ? (
          communityPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onVote={onVote}
            />
          ))
        ) : (
          <div className="rounded-2xl border bg-white p-8 text-center text-gray-500">
            No posts here yet. Be the first to post!
          </div>
        )}
      </div>
    </div>
  );
}