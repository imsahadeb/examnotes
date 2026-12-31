import NextAuth, { CredentialsSignin } from "next-auth";
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Facebook from "next-auth/providers/facebook";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Twitter from "next-auth/providers/twitter";
import { sendWelcomeEmail } from "@/lib/auth-email";
import {
  getActiveSsoProviders,
  getAuthSettingsResolved,
  getOrCreateAuthSecret,
  upsertAuthUser,
  verifyEmailPassword,
  type SsoProviderId,
} from "@/lib/learn-progress-db";

export type SupportedAuthProvider = SsoProviderId;

class EmailNotVerifiedError extends CredentialsSignin {
  code = "email_not_verified";
}

class AccountBlockedError extends CredentialsSignin {
  code = "account_blocked";
}

export async function getEnabledAuthProviders(): Promise<SupportedAuthProvider[]> {
  const active = await getActiveSsoProviders();
  return active.map((a) => a.provider);
}

async function buildDynamicConfig(): Promise<NextAuthConfig> {
  const [activeSso, authSecret, authSettings] = await Promise.all([
    getActiveSsoProviders(),
    getOrCreateAuthSecret(),
    getAuthSettingsResolved(),
  ]);
  const parsedDays = Math.floor(Number(authSettings.session_days));
  const sessionDays = Number.isFinite(parsedDays) && parsedDays >= 7 ? Math.min(365, parsedDays) : 7;
  const providers: NextAuthConfig["providers"] = [
    Credentials({
      name: "Email and Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string" ? credentials.email.trim() : "";
        const password =
          typeof credentials?.password === "string" ? credentials.password : "";
        if (!email || !password) return null;

        const res = await verifyEmailPassword(email, password);
        if (!res.ok) {
          if (res.reason === "unverified") throw new EmailNotVerifiedError();
          if (res.reason === "blocked") throw new AccountBlockedError();
          return null;
        }
        return res.user;
      },
    }),
  ];

  for (const sso of activeSso) {
    if (sso.provider === "google") {
      providers.push(
        Google({
          clientId: sso.clientId,
          clientSecret: sso.clientSecret,
          authorization: {
            params: { scope: "openid email profile", prompt: "select_account" },
          },
        })
      );
    } else if (sso.provider === "github") {
      providers.push(
        GitHub({
          clientId: sso.clientId,
          clientSecret: sso.clientSecret,
        })
      );
    } else if (sso.provider === "twitter") {
      providers.push(
        Twitter({
          clientId: sso.clientId,
          clientSecret: sso.clientSecret,
        })
      );
    } else if (sso.provider === "facebook") {
      providers.push(
        Facebook({
          clientId: sso.clientId,
          clientSecret: sso.clientSecret,
        })
      );
    }
  }

  return {
    trustHost: true,
    secret: authSecret,
    session: {
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * sessionDays,
      updateAge: 60 * 60 * 24, // auto-renews session expiry every 24h on active visit
    },
    pages: {
      signIn: "/login",
    },
    providers,
    callbacks: {
      async signIn({ user, account }) {
        if (!account || account.provider === "credentials") return true;
        try {
          const upserted = await upsertAuthUser({
            email: user.email,
            name: user.name,
            image: user.image,
            provider: account.provider,
            providerAccountId: account.providerAccountId,
          });
          if (upserted.isBlocked) {
            return "/login?error=account_blocked";
          }
          if (upserted.isNew && user.email) {
            void sendWelcomeEmail(user.email, user.name).catch(() => {});
          }
          (user as { id?: string; role?: string }).id = upserted.id;
          (user as { id?: string; role?: string }).role = upserted.role;
          return true;
        } catch (err) {
          console.error("[auth] signIn error:", err);
          return false;
        }
      },
      async jwt({ token, user, account }) {
        if (account && user) {
          if (typeof user.id === "string") {
            token.dbUserId = user.id;
          }
          token.provider = account.provider;
          token.role = (user as { role?: string }).role === "admin" ? "admin" : "user";
        }
        return token;
      },
      async session({ session, token }) {
        if (session.user && typeof token.dbUserId === "string") {
          const u = session.user as { id?: string; provider?: string; role?: string };
          u.id = token.dbUserId;
          if (typeof token.provider === "string") u.provider = token.provider;
          u.role = token.role === "admin" ? "admin" : "user";
        }
        return session;
      },
    },
  };
}

export const { handlers, auth, signIn, signOut } = NextAuth(async () => buildDynamicConfig());
