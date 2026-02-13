'use client';

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

import Profile from "@/components/Profile";

const UserProfile = ({ params }) => {
  const router = useRouter();
  const { data: session } = useSession();

  const [posts, setPosts] = useState([]);
  const searchParams = useSearchParams();
  const username = searchParams.get('username');

  useEffect(() => {
    const fetchPosts = async () => {
      const userId = await params;
      const response = await fetch(`/api/users/${userId?.id}/posts`);
      const data = await response.json();

      setPosts(data);
    }

    if(session?.user.id) fetchPosts();
  }, [])

  return (
    <Profile 
      name={`${username}'s`}
      desc={`Welcome to ${username}'s profile page`}
      data={posts}
    />
  )
}

export default UserProfile