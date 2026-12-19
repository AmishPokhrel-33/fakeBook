import { Link } from "react-router-dom";
import type { Community } from "../types";

interface RightSidebarProps {
  communities: Community[];
}

export default function RightSidebar({
  communities,
}: RightSidebarProps) {
  const popular = [...communities]
    .sort((a, b) => b.members - a.members)
    .slice(0, 4);

  return (
    <aside className="sticky top-20 hidden w-72 shrink-0 space-y-5 xl:block">
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <h3 className="mb-4 font-bold">Popular Communities</h3>

        <div className="space-y-4">
          {popular.map((community) => (
            <Link
              key={community.name}
              to={`/community/${community.name}`}
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                {community.name[0].toUpperCase()}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  c/{community.name}
                </p>
                <p className="text-xs text-gray-500">
                  {community.members.toLocaleString()} members
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/communities"
          className="mt-5 block text-center text-sm font-semibold text-orange-600 hover:underline"
        >
          Explore all communities
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <h3 className="font-bold">About Fakebook</h3>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          A place to share ideas, discover communities and connect
          with people who share your interests.
        </p>

        <div className="mt-4 border-t pt-3 text-xs text-gray-400">
          © 2026 Fakebook
        </div>
      </div>
    </aside>
  );
}