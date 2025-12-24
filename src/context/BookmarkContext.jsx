import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const BookmarkContext = createContext();

export const useBookmarks = () => {
  const ctx = useContext(BookmarkContext);
  if (!ctx) throw new Error('useBookmarks must be used within BookmarkProvider');
  return ctx;
};

export const BookmarkProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [bookmarks, setBookmarks] = useState([]); // array of postIds

  const key = currentUser ? `bookmarks_${currentUser.username}` : 'bookmarks_guest';

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      setBookmarks(raw ? JSON.parse(raw) : []);
    } catch {
      setBookmarks([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(bookmarks));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookmarks]);

  const isBookmarked = (postId) => bookmarks.includes(postId);

  const toggleBookmark = (postId) => {
    setBookmarks((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [postId, ...prev]
    );
  };

  const value = { bookmarks, isBookmarked, toggleBookmark };

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
};
