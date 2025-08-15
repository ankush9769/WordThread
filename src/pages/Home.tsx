import React, { useState, useEffect } from 'react';
import CreatePost from '../components/CreatePost';
import Post from '../components/Post';
import { MessageCircle } from 'lucide-react';

const Home = () => {
  const [posts, setPosts] = useState<any[]>([]);

  // Mock data for demonstration
  const mockPosts = [
    {
      _id: "1",
      content: "Just launched my new project! Excited to share it with everyone. The journey has been incredible and I can't wait to see what's next! 🚀 #ReactJS #WebDev",
      author: { username: "johndoe" },
      photo: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: ["user1", "user2", "user3"],
      comments: [
        { userId: { username: "alice" }, text: "Congratulations! This looks amazing! 🎉" },
        { userId: { username: "bob" }, text: "Can't wait to try it out! When will it be available?" }
      ]
    },
    {
      _id: "2",
      content: "Beautiful sunset from my weekend hike. Nature never fails to amaze me! 🌅 There's something magical about watching the day transition into night from a mountaintop.",
      author: { username: "naturelover" },
      photo: "https://images.pexels.com/photos/1166209/pexels-photo-1166209.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      likes: ["user4", "user5", "user6", "user7"],
      comments: [
        { userId: { username: "charlie" }, text: "Absolutely stunning! Where was this taken?" },
        { userId: { username: "diana" }, text: "This makes me want to go hiking right now!" }
      ]
    },
    {
      _id: "3",
      content: "Working on some new designs today. The creative process is so fulfilling! ✨ Sometimes the best ideas come when you least expect them. #Design #Creativity",
      author: { username: "designer123" },
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      likes: ["user6", "user8", "user9"],
      comments: [
        { userId: { username: "eve" }, text: "Love your design aesthetic! Keep up the great work!" }
      ]
    },
    {
      _id: "4",
      content: "Just finished reading an amazing book about artificial intelligence and its impact on society. The future is both exciting and challenging! 📚🤖 #AI #Technology #Books",
      author: { username: "bookworm" },
      photo: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      likes: ["user10", "user11"],
      comments: []
    }
  ];

  useEffect(() => {
    setPosts(mockPosts);
  }, []);

  const handleCreatePost = (content: string, photo: File | null) => {
    const newPost = {
      _id: Date.now().toString(),
      content,
      author: { username: "currentuser" },
      photo: photo ? URL.createObjectURL(photo) : undefined,
      createdAt: new Date(),
      likes: [],
      comments: []
    };

    setPosts([newPost, ...posts]);
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post._id === postId) {
        const isLiked = post.likes.includes("currentuser");
        return {
          ...post,
          likes: isLiked 
            ? post.likes.filter((id: string) => id !== "currentuser")
            : [...post.likes, "currentuser"]
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string, text: string) => {
    setPosts(posts.map(post => {
      if (post._id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            userId: { username: "currentuser" },
            text
          }]
        };
      }
      return post;
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6 lg:ml-64 xl:mr-80">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Home</h1>
          <p className="text-gray-600">See what's happening in your world</p>
        </div>

        {/* Create Post */}
        <CreatePost onCreatePost={handleCreatePost} />

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.length > 0 ? (
            posts.map((post) => (
              <Post
                key={post._id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
              />
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-500">Be the first to share something amazing!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;