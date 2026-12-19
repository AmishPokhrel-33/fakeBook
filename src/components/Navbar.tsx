import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";

interface NavbarProps {
  onSearch: (value: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (value: string) => {
    setSearch(value);
    onSearch(value);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-3">
          <button
            className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-lg font-bold text-white">
              F
            </div>
            <span className="text-xl font-bold tracking-tight">
              Fakebook
            </span>
          </Link>
        </div>

        <div className="hidden w-full max-w-xl items-center rounded-full bg-gray-100 px-4 md:flex">
          <Search size={19} className="text-gray-500" />
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search Fakebook..."
            className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/create"
            className="flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Create Post</span>
          </Link>

          <button
            onClick={() => navigate("/profile")}
            className="rounded-full p-2 hover:bg-gray-100"
            aria-label="Profile"
          >
            <MessageCircle size={21} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t bg-white p-4 lg:hidden">
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search Fakebook..."
            className="w-full rounded-lg bg-gray-100 px-4 py-3 outline-none"
          />

          <div className="mt-3 flex flex-col gap-3">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/communities" onClick={() => setMenuOpen(false)}>
              Communities
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}