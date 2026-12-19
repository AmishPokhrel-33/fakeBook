import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/sidebar";
import RightSidebar from "./components/Rightsidebar";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Communities from "./pages/Communities";
import CommunityPage from "./pages/Communitypage";
import PostDetails from "./pages/PostDetails";
import Profile from "./pages/Profile";

import { initialCommunities, initialPosts } from "./data";

import type { Post, Community } from "./types";

function AppContent() {
  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const saved = localStorage.getItem("fakebook_posts");
      return saved ? JSON.parse(saved) as Post[] : initialPosts;
    } catch {
      return initialPosts;
    }
  });

  const [communities, setCommunities] = useState<Community[]>(() => {
    try {
      const saved = localStorage.getItem("fakebook_communities");
      return saved
        ? JSON.parse(saved) as Community[]
        : initialCommunities;
    } catch {
      return initialCommunities;
    }
  });

  const [joined, setJoined] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("fakebook_joined");
      return saved ? JSON.parse(saved) as string[] : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("fakebook_posts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(
      "fakebook_communities",
      JSON.stringify(communities)
    );
  }, [communities]);

  useEffect(() => {
    localStorage.setItem("fakebook_joined", JSON.stringify(joined));
  }, [joined]);

  const handleCreatePost = (post: Post) => {
    setPosts((current) => [post, ...current]);
  };

  const handleVote = (id: string, amount: number) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? { ...post, votes: post.votes + amount }
          : post
      )
    );
  };

  const handleJoin = (name: string) => {
    const isJoined = joined.includes(name);

    setJoined((current) =>
      isJoined
        ? current.filter((item) => item !== name)
        : [...current, name]
    );

    setCommunities((current) =>
      current.map((community) =>
        community.name === name
          ? {
              ...community,
              members: Math.max(
                0,
                community.members + (isJoined ? -1 : 1)
              ),
            }
          : community
      )
    );
  };

  const handleCreateCommunity = (community: Community) => {
    setCommunities((current) => [...current, community]);
    setJoined((current) => [...current, community.name]);
  };

  const handleComment = (postId: string, text: string) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: crypto.randomUUID(),
                  author: "You",
                  text,
                },
              ],
            }
          : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Navbar onSearch={setSearch} />

      <div className="mx-auto flex max-w-[1500px] gap-6 px-4 pt-20">
        <Sidebar communities={communities} />

        <main className="min-w-0 flex-1 py-5">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  posts={posts}
                  onVote={handleVote}
                  search={search}
                />
              }
            />

            <Route
              path="/create"
              element={
                <CreatePost
                  communities={communities}
                  onCreate={handleCreatePost}
                />
              }
            />

            <Route
              path="/communities"
              element={
                <Communities
                  communities={communities}
                  joined={joined}
                  onJoin={handleJoin}
                  onCreate={handleCreateCommunity}
                />
              }
            />

            <Route
              path="/community/:name"
              element={
                <CommunityPage
                  communities={communities}
                  posts={posts}
                  joined={joined}
                  onJoin={handleJoin}
                  onVote={handleVote}
                />
              }
            />

            <Route
              path="/post/:id"
              element={
                <PostDetails
                  posts={posts}
                  onVote={handleVote}
                  onComment={handleComment}
                />
              }
            />

            <Route
              path="/profile"
              element={
                <Profile
                  posts={posts}
                  joined={joined}
                  onVote={handleVote}
                />
              }
            />

            <Route
              path="*"
              element={
                <div className="rounded-2xl border bg-white p-10 text-center">
                  <h1 className="text-2xl font-bold">404</h1>
                  <p className="mt-2 text-gray-500">
                    This page doesn't exist.
                  </p>
                </div>
              }
            />
          </Routes>
        </main>

        <div className="py-5">
          <RightSidebar communities={communities} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}