"use client";
import React from "react";
import { marked } from "marked";

const content =
  "The current president of Nigeria is **Bola Ahmed Tinubu** now lets welcome him \n Mr. President";

const page = () => {
  return (
    <div>
      <p dangerouslySetInnerHTML={{ __html: marked(content) }} />
    </div>
  );
};

export default page;
