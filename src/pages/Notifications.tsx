import React, { useState } from 'react';
import { Bell, Heart, MessageCircle, UserPlus, Share, User, Clock } from 'lucide-react';

const Notifications = () => {
  const [activeTab, setActiveTab] = useState('all');

  const notifications = [
    {
      id: 1,
      type: 'like',
      user: { username: 'alice_dev', name: 'Alice Johnson' },
      content: 'liked your post about React development',
      post: 'Just finished building an amazing React component...',
      time: '2m ago',
      read: false
    },
    {
      id: 2,
      type: 'comment',
      user: { username: 'bob_designer', name: 'Bob Smith' },
      content: 'commented on your post',
      comment: 'This is exactly what I was looking for! Thanks for sharing.',
      post: 'Here\'s a quick tutorial on CSS Grid...',
      time: '15m ago',
      read: false
    },
    {
      id: 3,
      type: 'follow',
      user: { username: 'carol_pm', name: 'Carol Davis' },
      content: 'started following you',
      time: '1h ago',
      read: true
    },
    {
      id: 4,
      type: 'share',
      user: { username: 'david_cto', name: 'David Wilson' },
      content: 'shared your post',
      post: 'The future of web development is bright...',
      time: '2h ago',
      read: true
    },
    {
      id: 5,
      type: 'like',
      user: { username: 'emma_ux', name: 'Emma Brown' },
      content: 'liked your comment',
      comment: 'Great point about user experience design!',
      time: '3h ago',
      read: true
    },
    {
      id: 6,
      type: 'comment',
      user: { username: 'frank_dev', name: 'Frank Miller' },
      content: 'replied to your comment',
      comment: 'I completely agree with your perspective on this.',
      time: '5h ago',
      read: true
    }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-red-500" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'follow':
        return <UserPlus className="w-5 h-5 text-green-500" />;
      case 'share':
        return <Share className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !notification.read;
    return notification.type === activeTab;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6 lg:ml-64 xl:mr-80">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600">Stay updated with your latest activity</p>
          </div>
          {unreadCount > 0 && (
            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {unreadCount} new
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
          <div className="flex space-x-8 px-6 py-4 overflow-x-auto">
            {[
              { id: 'all', label: 'All' },
              { id: 'unread', label: 'Unread' },
              { id: 'like', label: 'Likes' },
              { id: 'comment', label: 'Comments' },
              { id: 'follow', label: 'Follows' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-2 border-b-2 transition-colors font-medium whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {tab.id === 'unread' && unreadCount > 0 && (
                  <span className="ml-2 bg-red-500 text-white px-2 py-0.5 rounded-full text-xs">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer ${
                  !notification.read ? 'border-l-4 border-l-blue-500' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  {/* User Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      {getNotificationIcon(notification.type)}
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900">
                          {notification.user.name}
                        </span>
                        <span className="text-gray-600 text-sm">
                          @{notification.user.username}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500 text-sm">
                        <Clock className="w-3 h-3" />
                        <span>{notification.time}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-2">{notification.content}</p>

                    {/* Show related content */}
                    {notification.post && (
                      <div className="bg-gray-50 rounded-lg p-3 mt-2">
                        <p className="text-gray-600 text-sm italic">"{notification.post}"</p>
                      </div>
                    )}

                    {notification.comment && (
                      <div className="bg-blue-50 rounded-lg p-3 mt-2">
                        <p className="text-blue-700 text-sm">"{notification.comment}"</p>
                      </div>
                    )}

                    {/* Action buttons for certain notification types */}
                    {notification.type === 'follow' && (
                      <div className="mt-3">
                        <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors mr-2">
                          Follow Back
                        </button>
                        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                          View Profile
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Unread indicator */}
                  {!notification.read && (
                    <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-500">
                {activeTab === 'unread' 
                  ? "You're all caught up! No unread notifications."
                  : "When you get notifications, they'll show up here."
                }
              </p>
            </div>
          )}
        </div>

        {/* Mark all as read button */}
        {unreadCount > 0 && (
          <div className="mt-6 text-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors">
              Mark all as read
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;