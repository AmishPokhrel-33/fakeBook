import { Link, NavLink } from "react-router-dom";
import {
  Home,
  Compass,
  Users,
  Plus,
  User,
} from "lucide-react";
import type { Community } from "../types";

interface SidebarProps {
  communities: Community[];
}

export default function Sidebar({ communities }: SidebarProps) {
  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
      isActive
        ? "bg-orange-50 text-orange-700"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-80px)] w-64 shrink-0 overflow-y-auto border-r border-gray-100 px-4 py-5 lg:block">
      <div className="space-y-2">
        <NavLink to="/" className={linkStyle}>
          <Home size={19} /> Home
        </NavLink>

        <NavLink to="/communities" className={linkStyle}>
          <Compass size={19} /> Explore Communities
        </NavLink>

        <NavLink to="/create" className={linkStyle}>
          <Plus size={19} /> Create Post
        </NavLink>

        <NavLink to="/profile" className={linkStyle}>
          <User size={19} /> My Profile
        </NavLink>
      </div>

      <div className="my-6 border-t border-gray-200" />

      <div className="mb-3 flex items-center justify-between px-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Communities
        </h3>
        <Users size={16} className="text-gray-400" />
      </div>

      <div className="space-y-1">
        {communities.map((community) => (
          <Link
            key={community.name}
            to={`/community/${community.name}`}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
              {community.name[0].toUpperCase()}
            </div>
            <span>c/{community.name}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}