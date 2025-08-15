import React, { useState } from 'react';
import { Search, TrendingUp, Hash, User, MapPin } from 'lucide-react';
import Post from '../components/Post';

const Explore = () => {
  const [activeTab, setActiveTab] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');

  const trendingPosts = [
    {
      _id: "t1",
      content: "The future of web development is here! Just discovered this amazing new framework that's going to change everything. The developer experience is incredible! 🚀 #WebDev #Tech",
      author: { username: "techguru" },
      photo: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
      likes: ["user1", "user2", "user3", "user4", "user5"],
      comments: [
        { userId: { username: "developer1" }, text: "This looks amazing! Can't wait to try it out!" },
        { userId: { username: "coder2" }, text: "Finally, something that makes sense!" }
      ]
    },
    {
      _id: "t2",
      content: "Breaking: Major breakthrough in AI research announced today! This could revolutionize how we interact with technology. The implications are mind-blowing! 🤖✨ #AI #Innovation",
      author: { username: "airesearcher" },
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: ["user6", "user7", "user8", "user9"],
      comments: [
        { userId: { username: "scientist" }, text: "This is groundbreaking research!" }
      ]
    }
  ];

  const trendingTopics = [
    { tag: '#ReactJS', posts: '45.2K', trend: 'up' },
    { tag: '#WebDevelopment', posts: '32.1K', trend: 'up' },
    { tag: '#JavaScript', posts: '28.7K', trend: 'up' },
    { tag: '#AI', posts: '25.3K', trend: 'up' },
    { tag: '#TechNews', posts: '19.8K', trend: 'down' },
    { tag: '#Design', posts: '17.2K', trend: 'up' },
  ];

  const suggestedUsers = [
    { username: 'sarah_dev', name: 'Sarah Wilson', followers: '12.3K', verified: true, bio: 'Frontend Developer at Google' },
    { username: 'mike_designer', name: 'Mike Chen', followers: '8.7K', verified: false, bio: 'UI/UX Designer & Illustrator' },
    { username: 'emma_ai', name: 'Emma Davis', followers: '15.1K', verified: true, bio: 'AI Researcher at OpenAI' },
    { username: 'john_startup', name: 'John Smith', followers: '6.2K', verified: false, bio: 'Startup Founder & Entrepreneur' },
  ];

  const locations = [
    { name: 'San Francisco, CA', posts: '234K' },
    { name: 'New York, NY', posts: '189K' },
    { name: 'London, UK', posts: '156K' },
    { name: 'Tokyo, Japan', posts: '143K' },
    { name: 'Berlin, Germany', posts: '98K' },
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
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Explore</h1>
          <p className="text-gray-600">Discover what's happening around the world</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for posts, people, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
          <div className="flex space-x-8 px-6 py-4">
            {[
              { id: 'trending', label: 'Trending', icon: TrendingUp },
              { id: 'topics', label: 'Topics', icon: Hash },
              { id: 'people', label: 'People', icon: User },
              { id: 'places', label: 'Places', icon: MapPin }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 pb-2 border-b-2 transition-colors font-medium ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'trending' && (
            <div className="space-y-6">
              {trendingPosts.map((post) => (
                <Post
                  key={post._id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                />
              ))}
            </div>
          )}

          {activeTab === 'topics' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Trending Topics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-blue-600 hover:text-blue-700">{topic.tag}</h3>
                        <p className="text-sm text-gray-500">{topic.posts} posts</p>
                      </div>
                      <div className={`flex items-center space-x-1 ${
                        topic.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <TrendingUp className={`w-4 h-4 ${topic.trend === 'down' ? 'rotate-180' : ''}`} />
                        <span className="text-sm font-medium">
                          {topic.trend === 'up' ? 'Trending' : 'Declining'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'people' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Suggested People</h2>
              <div className="space-y-4">
                {suggestedUsers.map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900">{user.name}</h3>
                          {user.verified && (
                            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs">✓</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">@{user.username}</p>
                        <p className="text-sm text-gray-500">{user.bio}</p>
                        <p className="text-xs text-gray-400">{user.followers} followers</p>
                      </div>
                    </div>
                    <button className="bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition-colors">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'places' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Trending Places</h2>
              <div className="space-y-4">
                {locations.map((location, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{location.name}</h3>
                        <p className="text-sm text-gray-500">{location.posts} posts</p>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Explore
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;