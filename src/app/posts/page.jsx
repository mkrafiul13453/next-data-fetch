import React from 'react';

const getPosts = async () =>{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    return res.json();
}


const AllPosts = async () => {
    // const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    // const posts = await res.json();
    const posts = await getPosts();
    return (
        <div>
            <h1>The post length is : {posts.length}</h1>
        </div>
    );
};

export default AllPosts;