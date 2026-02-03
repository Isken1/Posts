import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Post() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data))
  }, [id])

  if (!post) return <p>Загрузка...</p>

  return (
    <div className="card">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <button onClick={() => navigate("/posts")}>Назад</button>
    </div>
  )
}

export default Post;
