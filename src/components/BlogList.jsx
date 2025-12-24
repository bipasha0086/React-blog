import React from 'react';
import BlogCard from './BlogCard';
import '../styles/BlogList.css';

/**
 * BlogList Component
 * Renders a grid of blog post cards
 * Handles empty state when no posts are available
 * 
 * @param {Array} posts - Array of blog post objects
 */
const BlogList = ({ posts }) => {
  // Validate posts array
  const validPosts = Array.isArray(posts) ? posts : [];
  
  // Handle empty state
  if (validPosts.length === 0) {
    return (
      <div className="blog-list-empty">
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <h2>No posts found</h2>
          <p>Be the first to create a blog post!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-list" style={{ display: 'grid', opacity: 1 }}>
      {validPosts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default BlogList;
