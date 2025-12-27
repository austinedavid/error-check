"use client";
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface IPost {
  title: string;
  desc: string;
}
const Query = () => {
  const [isAvailable, setIsavailable] = useState<boolean>(false);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: ["my-mutation"],
    mutationFn: async () => {
      const response = await fetch("/api/post", {
        method: "POST",
        body: JSON.stringify({
          title: "query client",
          desc: "how to use query client",
        }),
      });
      return response;
    },
    onSuccess: async (response) => {
      const body = await response.json();
      if (response.ok) {
        queryClient.invalidateQueries({ queryKey: ["my-query"] });
        return alert(body.message);
      }
      alert("something went wrong");
    },
  });
  const { data, isError, error, isLoading } = useQuery<IPost[]>({
    queryKey: ["my-query", isAvailable],
    queryFn: async () => {
      const response = await fetch("/api/post");
      const result = await response.json();
      return result;
    },
  });
  // is loading
  if (isLoading) return <p>loading...</p>;
  // check error
  if (isError) return <p>{error.message}</p>;

  return (
    <div>
      {Array.isArray(data) &&
        data.map((post, index) => (
          <div key={index}>
            <p>{post.title}</p>
            <p>{post.desc}</p>
          </div>
        ))}

      <button onClick={() => mutation.mutate()}>
        {mutation.isPending ? "Creating post..." : "Create post"}
      </button>
    </div>
  );
};

export default Query;
