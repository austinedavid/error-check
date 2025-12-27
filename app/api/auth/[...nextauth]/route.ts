import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/prisma/connection.prisma";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";

declare module "next-auth" {
  interface Session {
    user: {
      name: string;
      email: string;
      image: string;
      age: number;
      id: string;
      role: string;
    };
  }
}

export const authOptions: NextAuthOptions = {
  // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
      name: "NEXT COLLEGE",
      credentials: {
        username: {
          label: "Email",
          type: "text",
          placeholder: "enter your emaill address",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "enter password",
        },
      },
      async authorize(credentials, req) {
        const user = await prisma.user.findFirst({
          where: { email: credentials?.username },
          select: {
            name: true,
            email: true,
            image: true,
            id: true,
            password: true,
          },
        });
        if (!user) throw new Error("User does not exist");
        if (user.password !== credentials?.password)
          throw new Error("Wrong password");
        try {
          return user;
        } catch (error) {
          throw new Error("check your credentials");
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],

  callbacks: {
    async session({ session, user, token }) {
      console.log(session);
      const theUser = await prisma.user.findFirst({
        where: { email: session.user?.email! },
        select: {
          id: true,
          age: true,
        },
      });
      session.user.id = theUser?.id!;
      session.user.age = theUser?.age!;
      session.user.role = "ADMIN";

      return session;
    },
    async signIn({ user, account, profile, email, credentials }) {
      if (account?.provider == "google") {
        const isUser = await prisma.user.findFirst({
          where: { email: user.email! },
        });
        if (isUser) return true;
        await prisma.user.create({
          data: {
            email: user.email!,
            name: user.name!,
            image: user.image!,
            password: "anything",
            age: 78,
          },
        });
      }
      if (account?.provider == "github") {
        const isUser = await prisma.user.findFirst({
          where: { email: user.email! },
        });
        if (isUser) return true;
        await prisma.user.create({
          data: {
            email: user.email!,
            name: user.name!,
            image: user.image!,
            password: "anything",
            age: 78,
          },
        });
      }
      return true;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
