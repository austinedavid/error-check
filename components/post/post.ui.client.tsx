"use client";

import { useState } from "react";
import { usePostData } from "./post.data";

const PostNAV = () => {
  return (
    <div className=" flex-1/12">
      <p>postnav</p>
    </div>
  );
};

const MainPost = () => {
  const { postloading, postError, postdata } = usePostData();
  // check if is loading
  if (postloading)
    return (
      <div>
        <p>loading...</p>
      </div>
    );
  // check error
  if (postError)
    return (
      <div>
        <p>something went wrong</p>
      </div>
    );
  return (
    <div className=" flex-8/12">
      {Array.isArray(postdata) && postdata.length > 0 ? (
        <div>
          {postdata.map((post, index) => (
            <p key={index}>{post.title}</p>
          ))}
        </div>
      ) : (
        <div>empty</div>
      )}
    </div>
  );
};

const Terminal = () => {
  const [title, setTitle] = useState<string>("");
  const { makePost } = usePostData();

  const handlePost = () => {
    makePost.mutate({ title });
  };
  return (
    <div className=" flex-3/12">
      <p>terminal</p>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handlePost}>submut</button>
    </div>
  );
};

export const MainClient = () => {
  return (
    <div className=" flex-4/5 flex flex-col h-screen">
      <PostNAV />
      <MainPost />
      <Terminal />
    </div>
  );
};
