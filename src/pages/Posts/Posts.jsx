import React  from "react";
import {Link} from "react-router-dom";


function Posts( {posts} ){
    
    return(
        <div>
        {posts.map(post => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <Link to={`/posts/${post.id}`}>Посмотреть</Link>
          </div>
        ))}
      </div>
    )

}

export default Posts;

