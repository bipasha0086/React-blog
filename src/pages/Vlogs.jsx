import React, { useEffect, useState } from 'react';
import { useBlog } from '../context/BlogContext';
import BlogList from '../components/BlogList';

/**
 * Vlogs Page
 * Displays posts marked as vlogs in a random order.
 * Allows reshuffling to see a different random arrangement.
 */
const Vlogs = () => {
  const { getVlogsRandom, seedDemoPosts } = useBlog();
  const [vlogs, setVlogs] = useState([]);

  const refresh = () => {
    setVlogs(getVlogsRandom());
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="page-wrapper">
      <header className="page-header" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '1.6rem' }}>🎥</span>
        <h1 style={{ margin: 0 }}>Vlogs</h1>
        <button onClick={refresh} className="btn" style={{ marginLeft: 'auto' }}>
          Shuffle
        </button>
        <button
          onClick={() => {
            seedDemoPosts();
            refresh();
          }}
          className="btn"
        >
          Reset Demo Content
        </button>
      </header>

      <section>
        <BlogList posts={vlogs} />
      </section>
    </div>
  );
};

export default Vlogs;
