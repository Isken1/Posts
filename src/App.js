import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Posts from './pages/Posts/Posts';
import Post from './pages/Post/Post';

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => setPosts(json));
  }, []);

  return (
    <div className='App'>

      <Routes>
        <Route path="/" element={<Navigate to="/posts" />} />
        <Route path="/posts" element={<Posts posts={posts} />} />
        <Route path="/posts/:id" element={<Post />} />
      </Routes>
    </div>
  );
}

export default App;
