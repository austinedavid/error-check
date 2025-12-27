"use client";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const User = () => {
  const { data, status } = useSession();
  const [name, setName] = useState("");
  const router = useRouter();
  return (
    <div className=" w-full h-screen flex items-center justify-center">
      {status === "authenticated" ? (
        <div className=" flex flex-col gap-2">
          <p>{data?.user?.name}</p>
          <p>{data?.user?.email}</p>
          <p>{data?.expires}</p>
          <p>{data?.user.id}</p>
          <p>{data?.user.role}</p>
          <p>{data?.user.age}</p>
          <input onChange={(e) => setName(e.target.value)} />
        </div>
      ) : (
        <button onClick={() => router.push("/sign")} className=" bg-green-700">
          Sign In now
        </button>
      )}
    </div>
  );
};

export default User;
