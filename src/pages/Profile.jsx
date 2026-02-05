import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  HeartIcon as HeartOutline,
  ChatBubbleLeftIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

export default function Profile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState('');
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const isOwnProfile = currentUser.username === username;

  useEffect(() => {
    // Load user data
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userData = users.find((u) => u.username === username);
    if (userData) {
      setUser(userData);
      setBio(userData.bio);
    }

    // Load user's posts
    const allPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    const userPosts = allPosts.filter((post) => post.username === username);
    setPosts(userPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  }, [username]);

  const handleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const liked = post.likes.includes(currentUser.id);
          const updatedLikes = liked
            ? post.likes.filter((id) => id !== currentUser.id)
            : [...post.likes, currentUser.id];
          return { ...post, likes: updatedLikes };
        }
        return post;
      })
    );

    // Update posts in localStorage
    const allPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    const updatedPosts = allPosts.map((post) => {
      if (post.id === postId) {
        const liked = post.likes.includes(currentUser.id);
        const updatedLikes = liked
          ? post.likes.filter((id) => id !== currentUser.id)
          : [...post.likes, currentUser.id];
        return { ...post, likes: updatedLikes };
      }
      return post;
    });
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  const handleUpdateBio = () => {
    // Update user bio in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u) =>
      u.username === username ? { ...u, bio } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Update current user if it's their profile
    if (isOwnProfile) {
      const currentUserData = { ...currentUser, bio };
      localStorage.setItem('user', JSON.stringify(currentUserData));
    }

    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">User not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-24 h-24 rounded-full"
          />
          <div className="ml-6">
            <h2 className="text-2xl font-bold text-gray-900">{user.username}</h2>
            <p className="text-gray-500">Joined {new Date(user.createdAt).toLocaleDateString()}</p>
            {isEditing ? (
              <div className="mt-2 flex items-center space-x-2">
                <input
                  type="text"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="input-field"
                  placeholder="Write something about yourself..."
                />
                <button onClick={handleUpdateBio} className="btn-primary">
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setBio(user.bio);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="mt-2 flex items-center space-x-2">
                <p className="text-gray-700">{user.bio || 'No bio yet'}</p>
                {isOwnProfile && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <PencilSquareIcon className="h-5 w-5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
            {post.image && (
              <img
                src={post.image}
                alt="Post content"
                className="rounded-lg w-full mb-4"
              />
            )}
            <p className="text-gray-800 mb-4">{post.content}</p>
            <div className="flex items-center justify-between text-gray-500">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center space-x-1 hover:text-red-500"
                >
                  {post.likes.includes(currentUser.id) ? (
                    <HeartSolid className="h-6 w-6 text-red-500" />
                  ) : (
                    <HeartOutline className="h-6 w-6" />
                  )}
                  <span>{post.likes.length}</span>
                </button>
                <div className="flex items-center space-x-1">
                  <ChatBubbleLeftIcon className="h-6 w-6" />
                  <span>{post.comments.length}</span>
                </div>
              </div>
              <span className="text-sm">
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500">No posts yet</p>
          </div>
        )}
      </div>
    </div>
  );
} 