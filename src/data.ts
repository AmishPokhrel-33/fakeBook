import type { Community, Post } from "./types";

export const initialCommunities: Community[] = [
  {
    name: "technology",
    description: "Discuss technology, programming and innovation.",
    members: 12500,
  },
  {
    name: "nepal",
    description: "A community for everything related to Nepal.",
    members: 25000,
  },
  {
    name: "programming",
    description: "Share code, projects and programming knowledge.",
    members: 18000,
  },
  {
    name: "gaming",
    description: "Talk about games, gaming news and experiences.",
    members: 9000,
  },
];

export const initialPosts: Post[] = [
  {
    id: "1",
    title: "What programming language should I learn first?",
    content:
      "I am starting my programming journey. Should I begin with Python, JavaScript or C++? What do you recommend?",
    community: "programming",
    author: "CodeLearner",
    avatar: "https://i.pravatar.cc/100?img=12",
    image: "",
    votes: 125,
    comments: [
      {
        id: "c1",
        author: "Developer01",
        text: "Python is a great beginner-friendly language.",
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Beautiful places to visit in Nepal",
    content:
      "What are your favourite places to visit in Nepal? I would love to discover some hidden gems.",
    community: "nepal",
    author: "Traveller",
    avatar: "https://i.pravatar.cc/100?img=5",
    image: "",
    votes: 89,
    comments: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "What are you currently building?",
    content:
      "Share your side projects, websites, apps or anything interesting you are working on.",
    community: "technology",
    author: "TechExplorer",
    avatar: "https://i.pravatar.cc/100?img=15",
    image: "",
    votes: 54,
    comments: [],
    createdAt: new Date().toISOString(),
  },
];