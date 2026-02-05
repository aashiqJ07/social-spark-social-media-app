import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartIcon as HeartOutline,
  ChatBubbleLeftIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [showComments, setShowComments] = useState(null);
  const [newComment, setNewComment] = useState('');
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    // Load posts from localStorage
    const savedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    setPosts(savedPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  }, []);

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
  };

  const handleComment = (postId) => {
    if (!newComment.trim()) return;

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newCommentObj = {
            id: Date.now(),
            userId: currentUser.id,
            username: currentUser.username,
            text: newComment,
            createdAt: new Date().toISOString(),
          };
          return {
            ...post,
            comments: [...post.comments, newCommentObj],
          };
        }
        return post;
      })
    );
    setNewComment('');
  };

  useEffect(() => {
    // Save posts to localStorage whenever they change
    localStorage.setItem('posts', JSON.stringify(posts));
  }, [posts]);

  return (
    <div className="max-w-2xl mx-auto">
      {posts.map((post) => (
        <div key={post.id} className="bg-white rounded-lg shadow-md mb-6">
          <div className="p-4">
            <div className="flex items-center mb-4">
              <img
                src={post.userAvatar}
                alt={post.username}
                className="w-10 h-10 rounded-full"
              />
              <div className="ml-3">
                <Link
                  to={`/profile/${post.username}`}
                  className="font-medium text-gray-900 hover:underline"
                >
                  {post.username}
                </Link>
                <p className="text-sm text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {post.image && (
              <img
                src={post.image}
                alt="Post content"
                className="rounded-lg w-full mb-4"
              />
            )}

            <p className="text-gray-800 mb-4">{post.content}</p>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleLike(post.id)}
                className="flex items-center space-x-1 text-gray-500 hover:text-red-500"
              >
                {post.likes.includes(currentUser.id) ? (
                  <HeartSolid className="h-6 w-6 text-red-500" />
                ) : (
                  <HeartOutline className="h-6 w-6" />
                )}
                <span>{post.likes.length}</span>
              </button>

              <button
                onClick={() => setShowComments(showComments === post.id ? null : post.id)}
                className="flex items-center space-x-1 text-gray-500 hover:text-blue-500"
              >
                <ChatBubbleLeftIcon className="h-6 w-6" />
                <span>{post.comments.length}</span>
              </button>
            </div>

            {showComments === post.id && (
              <div className="mt-4 border-t pt-4">
                <div className="space-y-4 mb-4">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <div className="flex-1 bg-gray-50 rounded-lg px-4 py-2">
                        <div className="flex items-center justify-between">
                          <Link
                            to={`/profile/${comment.username}`}
                            className="font-medium text-gray-900 hover:underline"
                          >
                            {comment.username}
                          </Link>
                          <span className="text-sm text-gray-500">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-800 mt-1">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a comment..."
                    className="input-field flex-1"
                  />
                  <button
                    onClick={() => handleComment(post.id)}
                    className="btn-primary"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      {posts.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-500">No posts yet. Be the first to create one!</p>
          <Link to="/create" className="btn-primary inline-block mt-4">
            Create Post
          </Link>
        </div>
      )}
    </div>
  );
} 