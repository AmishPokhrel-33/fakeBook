import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowBigUp,
  ArrowBigDown,
  MessageCircle,
} from "lucide-react";
import type { Post } from "../types";

interface PostDetailsProps {
  posts: Post[];
  onVote: (id: string, amount: number) => void;
  onComment: (postId: string, text: string) => void;
}

export default function PostDetails({
  posts,
  onVote,
  onComment,
}: PostDetailsProps) {
  const { id } = useParams<{ id: string }>();
  const [comment, setComment] = useState("");

  const post = posts.find((item) => item.id === id);

  if (!post) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <h2 className="font-bold">Post not found</h2>
        <Link to="/" className="mt-3 inline-block text-orange-600">
          Return home
        </Link>
      </div>
    );
  }

  const submitComment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!comment.trim()) return;

    onComment(post.id, comment.trim());
    setComment("");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <article className="rounded-2xl border border-gray-200 bg-white p-6">
        <Link
          to={`/community/${post.community}`}
          className="text-sm font-bold text-orange-600 hover:underline"
        >
          c/{post.community}
        </Link>

        <h1 className="mt-3 text-2xl font-bold">{post.title}</h1>

        <p className="mt-2 text-sm text-gray-500">
          Posted by {post.author}
        </p>

        {post.content && (
          <p className="mt-5 whitespace-pre-wrap leading-7 text-gray-700">
            {post.content}
          </p>
        )}

        {post.image && (
          <img
            src={post.image}
            alt="Post attachment"
            className="mt-5 max-h-[500px] w-full rounded-xl object-cover"
          />
        )}

        <div className="mt-6 flex items-center gap-5 border-t pt-4">
          <button
            onClick={() => onVote(post.id, 1)}
            className="flex items-center gap-1 text-gray-600 hover:text-orange-600"
          >
            <ArrowBigUp /> Upvote
          </button>

          <span className="font-bold">{post.votes}</span>

          <button
            onClick={() => onVote(post.id, -1)}
            className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
          >
            <ArrowBigDown /> Downvote
          </button>

          <span className="ml-auto flex items-center gap-1 text-sm text-gray-500">
            <MessageCircle size={17} />
            {post.comments.length}
          </span>
        </div>
      </article>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold">Write a comment</h2>

        <form onSubmit={submitComment}>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Share your thoughts..."
            className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
          />

          <button className="mt-3 rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700">
            Comment
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold">
          Comments ({post.comments.length})
        </h2>

        <div className="space-y-4">
          {post.comments.length ? (
            post.comments.map((item) => (
              <div key={item.id} className="border-b pb-4 last:border-0">
                <p className="text-sm font-bold">{item.author}</p>
                <p className="mt-1 text-sm text-gray-600">
                  {item.text}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              No comments yet. Start the conversation!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}