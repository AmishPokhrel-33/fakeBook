import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowBigUp,
  ArrowBigDown,
  MessageCircle,
  Share2,
} from "lucide-react";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
  onVote: (id: string, amount: number) => void;
}

export default function PostCard({
  post,
  onVote,
}: PostCardProps) {
  const [copied, setCopied] = useState(false);

  const sharePost = async () => {
    const url = `${window.location.origin}/post/${post.id}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:border-gray-300">
      <div className="flex gap-3 p-4">
        <div className="flex flex-col items-center gap-1">
          <button
            onClick={() => onVote(post.id, 1)}
            className="rounded-lg p-1 text-gray-400 hover:bg-orange-50 hover:text-orange-600"
            aria-label="Upvote"
          >
            <ArrowBigUp size={24} />
          </button>

          <span className="text-sm font-bold">{post.votes}</span>

          <button
            onClick={() => onVote(post.id, -1)}
            className="rounded-lg p-1 text-gray-400 hover:bg-blue-50 hover:text-blue-600"
            aria-label="Downvote"
          >
            <ArrowBigDown size={24} />
          </button>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <Link
              to={`/community/${post.community}`}
              className="font-bold text-gray-800 hover:text-orange-600"
            >
              c/{post.community}
            </Link>
            <span>·</span>
            <span>Posted by {post.author}</span>
          </div>

          <Link to={`/post/${post.id}`}>
            <h2 className="text-lg font-bold text-gray-900 hover:text-orange-600">
              {post.title}
            </h2>

            {post.content && (
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                {post.content}
              </p>
            )}

            {post.image && (
              <img
                src={post.image}
                alt="Post attachment"
                className="mt-4 max-h-96 w-full rounded-xl object-cover"
              />
            )}
          </Link>

          <div className="mt-4 flex items-center gap-5">
            <Link
              to={`/post/${post.id}`}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-500 hover:bg-gray-100"
            >
              <MessageCircle size={17} />
              {post.comments.length} Comments
            </Link>

            <button
              onClick={sharePost}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-500 hover:bg-gray-100"
            >
              <Share2 size={17} />
              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}