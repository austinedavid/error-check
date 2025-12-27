"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const Signin = () => {
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [showError, setShowError] = useState<boolean>(false);
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const signData = await signIn("credentials", {
      username: email,
      password,
      callbackUrl: "/dashboard",
      redirect: false,
    });
    if (!signData?.ok) {
      console.log(signData);
      return setShowError(true);
    }
    router.push(signData?.url!);
  };
  return (
    <div className=" h-screen flex items-center justify-center">
      {showError && <p>wrong credentials</p>}
      <form
        onSubmit={handleSubmit}
        className=" w-[200px] p-2 border border-black flex flex-col gap-2"
      >
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          placeholder="email"
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="password"
          type="password"
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default Signin;
