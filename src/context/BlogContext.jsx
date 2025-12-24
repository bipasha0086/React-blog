import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the Blog Context
const BlogContext = createContext();

// Custom hook to use the Blog Context
// This makes it easier to consume the context in components
export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

// Blog Provider Component
// Manages all blog-related state and operations
export const BlogProvider = ({ children }) => {
  // State to store all blog posts
  const [posts, setPosts] = useState([]);
  
  // State to track if data is being loaded from localStorage
  const [loading, setLoading] = useState(true);

  // Generate rich sample posts for demo
  const generateSamplePosts = () => {
    const now = Date.now();
    const mk = (id, title, content, author, category, vlog = false) => ({
      id,
      title,
      content,
      author,
      category,
      vlog,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
    });

    return [
      mk(now + 0, 'Welcome to React Blog',
        'This is your first blog post! Start creating amazing content. React makes it easy to build interactive user interfaces. This blog application demonstrates the power of React hooks, Context API, and modern JavaScript features.',
        'Admin', 'Technology', true),
      mk(now + 1, 'Lavender Skies: Embracing Calm UI',
        'Soft palettes and gentle motion can transform your interface into a tranquil space. Explore lavender hues, subtle gradients, and micro-interactions that elevate delight.',
        'Ava', 'Design'),
      mk(now + 2, 'Travel Journal: Hidden Gems in Kyoto',
        'From quiet teahouses to serene bamboo groves, Kyoto charms at every turn. Lesser-known spots and rituals to savor a mindful journey.',
        'Ken', 'Travel', true),
      mk(now + 3, 'Productivity Hacks for Busy Students',
        'Try time boxing, friction-free note capture, and batch processing to reclaim focus. Simple systems win when life gets dense.',
        'Maya', 'Lifestyle'),
      mk(now + 4, "Comfort Food: Simple Pasta You'll Love",
        'Pantry staples, a dash of butter, and a whisper of herbs—comfort in minutes. Three variations to keep evenings cozy.',
        'Leo', 'Food'),
      mk(now + 5, 'Tech Trends 2026: AI in Everyday Apps',
        'Ambient AI will make interfaces more anticipatory. Privacy-respecting patterns and on-device models for practical smart features.',
        'Admin', 'Technology', true),
      mk(now + 6, 'Health: Gentle Morning Routines',
        'Breathing, stretching, and sunlight. Start small and build a sustainable routine that sets your day with clarity.',
        'Nora', 'Health'),
      mk(now + 7, 'Business: Side Projects that Ship',
        'Define scope, set weekly sprints, and find lightweight validation paths. Shipping beats perfection.',
        'Ishan', 'Business'),
      mk(now + 8, 'Design Systems: Tokens First',
        'Color, spacing, and typography tokens bring consistency. Scale design with clarity using variables and semantic naming.',
        'Ava', 'Design'),
      mk(now + 9, 'Travel: Weekend Getaways Near You',
        'Micro-adventures within a 2-hour radius. Pack light, plan loosely, and let curiosity lead.',
        'Ken', 'Travel'),
      mk(now + 10, 'Lifestyle: Digital Declutter Guide',
        'Archive, batch-delete, and set simple rules for inbox and feeds. Make your home screen calm again.',
        'Maya', 'Lifestyle', true),
      mk(now + 11, 'Food: One-Pot Comforts',
        'Hearty meals with minimal cleanup. Broths, grains, and seasonal vegetables that bring warmth.',
        'Leo', 'Food'),
    ];
  };

  // Load posts from localStorage when the app first mounts
  useEffect(() => {
    try {
      const savedPosts = localStorage.getItem('blogPosts');
      if (savedPosts) {
        const parsedPosts = JSON.parse(savedPosts);
        setPosts(parsedPosts);
      } else {
        // Initialize with rich sample posts if no posts exist
        const samplePosts = generateSamplePosts();
        setPosts(samplePosts);
        localStorage.setItem('blogPosts', JSON.stringify(samplePosts));
      }
    } catch (error) {
      console.error('Error loading posts from localStorage:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save posts to localStorage whenever the posts array changes
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem('blogPosts', JSON.stringify(posts));
      } catch (error) {
        console.error('Error saving posts to localStorage:', error);
      }
    }
  }, [posts, loading]);

  // Reset and re-seed demo content
  const seedDemoPosts = () => {
    const samplePosts = generateSamplePosts();
    setPosts(samplePosts);
    try {
      localStorage.setItem('blogPosts', JSON.stringify(samplePosts));
    } catch (error) {
      console.error('Error saving demo posts:', error);
    }
  };

  // Add a new blog post
  // Returns the newly created post
  const addPost = (postData) => {
    const newPost = {
      id: Date.now(), // Simple unique ID based on timestamp
      ...postData,
      likes: [],
      comments: [],
      category: postData.category || 'General',
      createdAt: new Date().toISOString(),
    };
    // Functional state update to avoid stale state issues
    setPosts((prev) => [newPost, ...(prev || [])]);
    return newPost;
  };

  // Update an existing blog post
  // Returns true if successful, false if post not found
  const updatePost = (id, updatedData) => {
    const postIndex = posts.findIndex((post) => post.id === id);
    if (postIndex === -1) {
      console.error('Post not found');
      return false;
    }

    const updatedPosts = [...posts];
    updatedPosts[postIndex] = {
      ...updatedPosts[postIndex],
      ...updatedData,
      updatedAt: new Date().toISOString(),
    };
    setPosts(updatedPosts);
    return true;
  };

  // Delete a blog post by ID
  // Returns true if successful, false if post not found
  const deletePost = (id) => {
    const postExists = posts.some((post) => post.id === id);
    if (!postExists) {
      console.error('Post not found');
      return false;
    }

    setPosts(posts.filter((post) => post.id !== id));
    return true;
  };

  // Get a single post by ID
  // Returns the post object or undefined if not found
  const getPostById = (id) => {
    return posts.find((post) => post.id === parseInt(id));
  };

  // Search posts by title or author
  // Returns filtered array of posts
  const searchPosts = (query) => {
    if (!query.trim()) {
      return posts;
    }
    
    const lowercaseQuery = query.toLowerCase();
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(lowercaseQuery) ||
        post.author.toLowerCase().includes(lowercaseQuery)
    );
  };

  // Toggle like on a post
  const toggleLike = (postId, userId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        const likes = post.likes || [];
        const hasLiked = likes.includes(userId);

        return {
          ...post,
          likes: hasLiked
            ? likes.filter((id) => id !== userId)
            : [...likes, userId],
        };
      }
      return post;
    });

    setPosts(updatedPosts);
  };

  // Add comment to a post
  const addComment = (postId, commentData) => {
    const comment = {
      id: Date.now(),
      ...commentData,
      createdAt: new Date().toISOString(),
    };

    const updatedPosts = posts.map((post) =>
      post.id === postId
        ? { ...post, comments: [...(post.comments || []), comment] }
        : post
    );

    setPosts(updatedPosts);
    return comment;
  };

  // Delete comment from a post
  const deleteComment = (postId, commentId) => {
    const updatedPosts = posts.map((post) =>
      post.id === postId
        ? {
            ...post,
            comments: (post.comments || []).filter((c) => c.id !== commentId),
          }
        : post
    );

    setPosts(updatedPosts);
  };

  // Filter posts by category
  const filterByCategory = (category) => {
    if (category === 'All') {
      return posts;
    }
    return posts.filter((post) => post.category === category);
  };

  // Get all unique categories
  const getCategories = () => {
    const categories = posts.map((post) => post.category || 'General');
    return ['All', ...new Set(categories)];
  };

  // Get posts marked as vlogs in random order
  const getVlogsRandom = () => {
    const vlogs = posts.filter((post) => post.vlog === true);
    // Fisher-Yates shuffle for unbiased random order
    const shuffled = [...vlogs];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Context value with all state and functions
  const value = {
    posts,
    loading,
    addPost,
    updatePost,
    deletePost,
    getPostById,
    searchPosts,
    toggleLike,
    addComment,
    deleteComment,
    filterByCategory,
    getCategories,
    getVlogsRandom,
    seedDemoPosts,
  };

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
};
