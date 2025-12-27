import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import prisma from "@/prisma/connection.prisma";

export async function GET(req: Request) {
  const allPost = [
    { title: "first post", desc: "post of the dat" },
    { title: "second post", desc: "last post for now" },
  ];
  return new Response(JSON.stringify(allPost), { status: 200 });
}

export async function POST(req: Request) {
  try {
    return new Response(
      JSON.stringify({ message: "post created successfully" })
    );
  } catch (error) {
    throw new Error("something went wrong");
  }
}
