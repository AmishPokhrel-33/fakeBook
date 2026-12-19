import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, Plus } from "lucide-react";
import type { Community } from "../types";

interface CommunitiesProps {
  communities: Community[];
  joined: string[];
  onJoin: (name: string) => void;
  onCreate: (community: Community) => void;
}

export default function Communities({
  communities,
  joined,
  onJoin,
  onCreate,
}: CommunitiesProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanName = name.trim().toLowerCase().replace(/\s+/g, "");

    if (
      !cleanName ||
      communities.some((item) => item.name === cleanName)
    ) {
      return;
    }

    onCreate({
      name: cleanName,
      description: description.trim(),
      members: 1,
    });

    setName("");
    setDescription("");
    setShowForm(false);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Communities</h1>
          <p className="mt-1 text-sm text-gray-500">
            Discover places to connect and share.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
        >
          <Plus size={17} /> Create
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mb-6 space-y-3 rounded-2xl border bg-white p-5"
        >
          <h2 className="font-bold">Create a community</h2>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Community name"
            className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder="What is your community about?"
            className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
          />

          <button className="rounded-xl bg-orange-600 px-5 py-2 font-semibold text-white">
            Create Community
          </button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {communities.map((community) => {
          const isJoined = joined.includes(community.name);

          return (
            <div
              key={community.name}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-700">
                  {community.name[0].toUpperCase()}
                </div>

                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Users size={14} />
                  {community.members.toLocaleString()}
                </span>
              </div>

              <Link
                to={`/community/${community.name}`}
                className="mt-4 block text-lg font-bold hover:text-orange-600"
              >
                c/{community.name}
              </Link>

              <p className="mt-2 min-h-12 text-sm text-gray-500">
                {community.description}
              </p>

              <button
                onClick={() => onJoin(community.name)}
                className={`mt-4 w-full rounded-xl py-2 text-sm font-bold ${
                  isJoined
                    ? "border border-gray-200 text-gray-600 hover:bg-gray-100"
                    : "bg-orange-600 text-white hover:bg-orange-700"
                }`}
              >
                {isJoined ? "Joined" : "Join Community"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}