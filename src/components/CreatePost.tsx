import React, { useState } from 'react';
import { User, Image as ImageIcon, X, Smile, MapPin, Calendar } from 'lucide-react';

interface CreatePostProps {
  onCreatePost: (content: string, photo: File | null) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onCreatePost }) => {
  const [content, setContent] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !photo) return;
    
    onCreatePost(content, photo);
    setContent('');
    setPhoto(null);
    setPhotoPreview(null);
    setIsExpanded(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6 overflow-hidden">
      <form onSubmit={handleSubmit} className="p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <textarea
              className="w-full resize-none border-none outline-none text-gray-900 text-lg placeholder-gray-500 bg-transparent"
              placeholder="What's happening?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              rows={isExpanded ? 4 : 2}
              style={{ minHeight: isExpanded ? '120px' : '60px' }}
            />
          </div>
        </div>

        {photoPreview && (
          <div className="mt-4 relative">
            <img
              src={photoPreview}
              alt="Preview"
              className="w-full rounded-xl max-h-80 object-cover"
            />
            <button
              type="button"
              onClick={removePhoto}
              className="absolute top-2 right-2 w-8 h-8 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 cursor-pointer transition-colors">
                  <ImageIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Photo</span>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />
                </label>
                
                <button
                  type="button"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 cursor-pointer transition-colors"
                >
                  <Smile className="w-5 h-5" />
                  <span className="text-sm font-medium">Emoji</span>
                </button>
                
                <button
                  type="button"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 cursor-pointer transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm font-medium">Location</span>
                </button>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-500">
                  {280 - content.length} characters left
                </div>
                <button
                  type="submit"
                  disabled={!content.trim() && !photo}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default CreatePost;