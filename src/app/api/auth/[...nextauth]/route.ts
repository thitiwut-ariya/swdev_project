import userLogin from "@/libs/authentication/userLogin";
import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

function sanitizeUser<T extends Record<string, any>>(user: T): T {
  const sanitized: Record<string, any> = {};
  for (const key in user) {
    sanitized[key] = user[key] ?? (typeof user[key] === "string" ? "" : user[key]);
  }
  return sanitized as T;
}

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials) return null;
        const user = await userLogin(credentials.email, credentials.password);

        if (user) {
          // Any object returned will be saved in `user` property of the JWT
          return user;
        } else {
          // If you return null then an error will be displayed advising the user to check their details.
          return null;

          // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // only assign if the property exists
        const u = user as Partial<{ _id: string; name: string; email: string; role: string; token: string; picture?: string }>;
        token = {
          ...token,
          _id: u._id ?? "",
          name: u.name ?? "",
          email: u.email ?? "",
          role: u.role ?? "user",
          token: u.token ?? "",
          picture: u.picture,
        };
      }
      return token;
    },

    async session({ session, token }) {
      session.user = {
        _id: token._id as string,
        name: token.name as string,
        email: token.email as string,
        role: token.role as string,
        token: token.token as string,
      };
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
