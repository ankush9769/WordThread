import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Share, 
  Bookmark,
  MoreHorizontal,
  User,
  Clock,
  Send
} from 'lucide-react';

interface PostProps {
  post: {
    _id: string;
    content: string;
    author: { username: string };
    photo?: string;
    createdAt: Date;
    likes: string[];
    comments: Array<{
      userId: { username: string };
      text: string;
    }>;
  };
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  currentUserId?: string;
}

const Post: React.FC<PostProps> = ({ post, onLike, onComment, currentUserId = "currentuser" }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUserId));
  const [isBookmarked, setIsBookmarked] = useState(false);

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMilliseconds = now.getTime() - new Date(date).getTime();
    const diffInHours = Math.floor(diffInMilliseconds / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0) {
      return `${diffInDays}d`;
    } else if (diffInHours > 0) {
      return `${diffInHours}h`;
    } else {
      return "now";
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(post._id);
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    onComment(post._id, commentText);
    setCommentText('');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Post by ${post.author.username}`,
        text: post.content,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow mb-6">
      {/* Post Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-bold text-gray-900">
                  {post.author?.username || "Unknown User"}
                </h4>
                <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-500 text-sm">@{post.author?.username?.toLowerCase()}</span>
              </div>
              <div className="flex items-center text-gray-500 text-sm mt-1">
                <Clock className="w-3 h-3 mr-1" />
                {formatTimeAgo(post.createdAt)}
              </div>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-6 pb-4">
        <p className="text-gray-800 leading-relaxed text-lg">{post.content}</p>
      </div>

      {/* Post Photo */}
      {post.photo && (
        <div className="px-6 pb-4">
          <img
            src={post.photo}
            alt="Post"
            className="w-full rounded-xl object-cover max-h-96 cursor-pointer hover:opacity-95 transition-opacity"
          />
        </div>
      )}

      {/* Post Stats */}
      <div className="px-6 py-2 text-sm text-gray-500 border-b border-gray-100">
        <div className="flex items-center space-x-4">
          <span>{post.likes?.length || 0} likes</span>
          <span>{post.comments?.length || 0} comments</span>
          <span>12 shares</span>
        </div>
      </div>

      {/* Post Actions */}
      <div className="px-6 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all group ${
              isLiked
                ? "text-red-500 bg-red-50"
                : "text-gray-600 hover:text-red-500 hover:bg-red-50"
            }`}
          >
            <Heart 
              className={`w-5 h-5 group-hover:scale-110 transition-transform ${
                isLiked ? "fill-current" : ""
              }`}
            />
            <span className="font-medium">Like</span>
          </button>
          
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 px-4 py-2 rounded-full text-gray-600 hover:text-blue-500 hover:bg-blue-50 transition-all group"
          >
            <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Comment</span>
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-4 py-2 rounded-full text-gray-600 hover:text-green-500 hover:bg-green-50 transition-all group"
          >
            <Share className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Share</span>
          </button>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all group ${
              isBookmarked
                ? "text-yellow-600 bg-yellow-50"
                : "text-gray-600 hover:text-yellow-600 hover:bg-yellow-50"
            }`}
          >
            <Bookmark 
              className={`w-5 h-5 group-hover:scale-110 transition-transform ${
                isBookmarked ? "fill-current" : ""
              }`}
            />
            <span className="font-medium">Save</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-100">
          {/* Existing Comments */}
          {post.comments?.length > 0 && (
            <div className="p-6 space-y-4">
              {post.comments.map((comment, index) => (
                <div key={index} className="flex space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-2xl px-4 py-3">
                      <div className="font-semibold text-gray-900 text-sm mb-1">
                        {comment.userId?.username || "Unknown User"}
                      </div>
                      <p className="text-gray-700">{comment.text}</p>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 ml-4">
                      <button className="text-xs text-gray-500 hover:text-gray-700">Like</button>
                      <button className="text-xs text-gray-500 hover:text-gray-700">Reply</button>
                      <span className="text-xs text-gray-400">2m</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add Comment */}
          <div className="p-6 pt-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 flex items-center space-x-2">
                <input
                  type="text"
                  className="flex-1 bg-gray-50 rounded-full px-4 py-3 text-gray-900 placeholder-gray-500 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleComment();
                    }
                  }}
                />
                <button
                  onClick={handleComment}
                  disabled={!commentText.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-full transition-colors shadow-lg hover:shadow-xl"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

export default Post;