'use client';

import { useState, useEffect, useRef } from "react";

import PromptCard from "./PromptCard";

const PromptCardList = ({data, handleTagClick}) => {
  return (
    <div className="mt-10 prompt_layout max-sm:w-full">
      {data.map((post) => (
        <PromptCard 
          key={post._id}
          post={post}
          handleTagClick={handleTagClick}
        />
      ))}
    </div>
  )
}

const Feed = () => {
  const [searchText, setSearchText] = useState('');
  const [posts, setPosts] = useState([]);
  const debounceTimeout = useRef(null);

  useEffect(() => {
    fetchPosts();
  }, [])

  const fetchPosts = async (query = '') => {
    try{
      const endpoint = query ? `/api/search?queryText=${encodeURIComponent(query)}` : '/api/prompt';
      const response = await fetch(endpoint);
      const data = await response.json();

      setPosts(data);
    } catch (error) { 
      setPosts([]);
    }
  }

  const handleSearchTextChange = async (e) => {
    const changedText = e.target.value;
    setSearchText(changedText);

    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);

    debounceTimeout.current = setTimeout(() => {
      if(changedText == ""){
        fetchPosts();
        return;
      }

      if(changedText == '#' || changedText == '@'){
        return;
      }
      fetchPosts(changedText);
    }, 500);
  }

  return (
    <section className="feed">
      <form className="relative w-full flex-center">
        <input 
          type="text"
          placeholder="Search for a #tag or a @username or a prompt"
          value={searchText}
          onChange={handleSearchTextChange}
          required
          className="search_input peer"
        />
      </form>

      <PromptCardList 
        data={posts}
        handleTagClick={() => {}}
      />
    </section>
  )
}

export default Feed