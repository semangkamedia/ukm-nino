// src/app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      await dbConnect();
      const existingUser = await User.findOne({ email: user.email });

      if (!existingUser) {
        const isFirstUser = (await User.countDocuments({})) === 0;
        await User.create({
          name: user.name,
          email: user.email,
          image: user.image,
          role: isFirstUser ? "admin" : "user",
          isApproved: isFirstUser ? true : false, // Admin otomatis true
        });
      }
      return true;
    },
    // WAJIB: Masukkan data role dan isApproved ke dalam JWT Token terlebih dahulu
    async jwt({ token, user, trigger, session }) {
      await dbConnect();
      const dbUser = await User.findOne({ email: token.email });
      if (dbUser) {
        token.role = dbUser.role;
        token.isApproved = dbUser.isApproved;
        token.id = dbUser._id;
      }
      return token;
    },
    // Salin data dari JWT Token ke dalam Session browser
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role;
        session.user.isApproved = token.isApproved;
        session.user.id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});

export { handler as GET, handler as POST };
