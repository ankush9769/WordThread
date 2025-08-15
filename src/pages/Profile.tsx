import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Calendar, 
  Link as LinkIcon, 
  Settings,
  Camera,
  Heart,
  MessageCircle,
  Share,
  Grid3X3,
  List
} from 'lucide-react';
import Post from '../components/Post';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const [viewMode, setViewMode] = useState('list');

  const userStats = {
    posts: 127,
    following: 892,
    followers: 1543
  };

  const userPosts = [
    {
      _id: "p1",
      content: "Working on some exciting new features for our app! Can't wait to share them with you all. The development process has been challenging but incredibly rewarding. 🚀",
      author: { username: "currentuser" },
      photo: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      likes: ["user1", "user2", "user3", "user4"],
      comments: [
        { userId: { username: "alice" }, text: "Looking forward to seeing what you've built!" },
        { userId: { username: "bob" }, text: "Your projects are always so innovative!" }
      ]
    },
    {
      _id: "p2",
      content: "Beautiful morning coffee and some coding. There's nothing quite like starting the day with a fresh cup and clean code! ☕️💻 #MorningMotivation",
      author: { username: "currentuser" },
      photo: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      likes: ["user5", "user6"],
      comments: []
    }
  ];

  const handleLike = (postId: string) => {
    console.log('Liked post:', postId);
  };

  const handleComment = (postId: string, text: string) => {
    console.log('Comment on post:', postId, text);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6 lg:ml-64 xl:mr-80">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6">
          {/* Cover Photo */}
          <div className="h-48 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 relative">
            <button className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-colors">
              <Camera className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-16 mb-4">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-white flex items-center justify-center">
                  <User className="w-16 h-16 text-white" />
                </div>
                <button className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-2 rounded-full font-medium transition-colors flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">John Doe</h1>
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">@johndoe</p>
              <p className="text-gray-800 mb-4">
                Full-stack developer passionate about creating amazing user experiences. 
                Love coffee, code, and everything in between! 🚀
              </p>
              
              <div className="flex items-center space-x-4 text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-1">
                  <LinkIcon className="w-4 h-4" />
                  <a href="#" className="text-sm text-blue-600 hover:underline">johndoe.dev</a>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Joined March 2020</span>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="font-bold text-gray-900">{userStats.posts}</div>
                  <div className="text-sm text-gray-600">Posts</div>
                </div>
                <div className="text-center cursor-pointer hover:text-blue-600 transition-colors">
                  <div className="font-bold text-gray-900">{userStats.following}</div>
                  <div className="text-sm text-gray-600">Following</div>
                </div>
                <div className="text-center cursor-pointer hover:text-blue-600 transition-colors">
                  <div className="font-bold text-gray-900">{userStats.followers}</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Navigation */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex space-x-8">
              {['posts', 'media', 'likes'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 border-b-2 transition-colors capitalize font-medium ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="space-y-6">
          {activeTab === 'posts' && (
            <>
              {viewMode === 'list' ? (
                <div className="space-y-6">
                  {userPosts.map((post) => (
                    <Post
                      key={post._id}
                      post={post}
                      onLike={handleLike}
                      onComment={handleComment}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userPosts.map((post) => (
                    <div key={post._id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                      {post.photo && (
                        <img src={post.photo} alt="Post" className="w-full h-48 object-cover" />
                      )}
                      <div className="p-4">
                        <p className="text-gray-800 text-sm line-clamp-3">{post.content}</p>
                        <div className="flex items-center justify-between mt-3 text-gray-500 text-sm">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Heart className="w-4 h-4" />
                              <span>{post.likes.length}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="w-4 h-4" />
                              <span>{post.comments.length}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'media' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {userPosts.filter(post => post.photo).map((post) => (
                <div key={post._id} className="aspect-square bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                  <img src={post.photo} alt="Media" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'likes' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No liked posts yet</h3>
              <p className="text-gray-500">Posts you like will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;