import React from 'react';
import { TrendingUp, Calendar, MapPin, Link as LinkIcon, User } from 'lucide-react';

const RightSidebar = () => {
  const trendingTopics = [
    { tag: '#ReactJS', posts: '45.2K', growth: '+12%' },
    { tag: '#WebDevelopment', posts: '32.1K', growth: '+8%' },
    { tag: '#JavaScript', posts: '28.7K', growth: '+15%' },
    { tag: '#TechNews', posts: '19.3K', growth: '+5%' },
    { tag: '#AI', posts: '16.8K', growth: '+22%' },
  ];

  const suggestedUsers = [
    { name: 'Sarah Wilson', username: 'sarahw_dev', followers: '12.3K', verified: true },
    { name: 'Mike Chen', username: 'mikechen', followers: '8.7K', verified: false },
    { name: 'Emma Davis', username: 'emma_designs', followers: '15.1K', verified: true },
  ];

  const upcomingEvents = [
    { title: 'React Conference 2024', date: 'Mar 15', location: 'San Francisco' },
    { title: 'Web Dev Meetup', date: 'Mar 20', location: 'Online' },
    { title: 'Tech Talk: AI Future', date: 'Mar 25', location: 'New York' },
  ];

  return (
    <div className="fixed right-0 top-16 h-full w-80 bg-white border-l border-gray-200 p-4 hidden xl:block overflow-y-auto">
      {/* Trending Topics */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-5 h-5 text-gray-600" />
          <h3 className="font-bold text-gray-900">Trending Topics</h3>
        </div>
        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div key={index} className="cursor-pointer hover:bg-white rounded-lg p-2 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-blue-600 hover:text-blue-700">{topic.tag}</p>
                  <p className="text-sm text-gray-500">{topic.posts} posts</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {topic.growth}
                </span>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium">
          Show more
        </button>
      </div>

      {/* Suggested Users */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Who to follow</h3>
        <div className="space-y-4">
          {suggestedUsers.map((user, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                    {user.verified && (
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">@{user.username}</p>
                  <p className="text-xs text-gray-400">{user.followers} followers</p>
                </div>
              </div>
              <button className="bg-black text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                Follow
              </button>
            </div>
          ))}
        </div>
        <button className="w-full mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium">
          Show more
        </button>
      </div>

      {/* Upcoming Events */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h3 className="font-bold text-gray-900">Upcoming Events</h3>
        </div>
        <div className="space-y-3">
          {upcomingEvents.map((event, index) => (
            <div key={index} className="cursor-pointer hover:bg-white rounded-lg p-2 transition-colors">
              <p className="font-semibold text-gray-900 text-sm">{event.title}</p>
              <div className="flex items-center space-x-3 mt-1">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{event.date}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-2 text-xs text-gray-500">
          <a href="#" className="hover:text-gray-700">Privacy</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-700">Terms</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-700">Help</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-700">About</a>
        </div>
        <p className="text-xs text-gray-400 mt-2">© 2024 WorldThread</p>
      </div>
    </div>
  );
};

export default RightSidebar;