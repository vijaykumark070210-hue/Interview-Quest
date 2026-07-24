import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  redirect,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { getCurrentAccount } from "./lib/accountStore";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const LoginPageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: () => {
    const account = getCurrentAccount();
    if (account) {
      throw redirect({ to: account.role === "admin" ? "/admin" : "/" });
    }
  },
  component: lazyRouteComponent(() => import("./pages/LoginPage"), "LoginPage"),
});

const HomePageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    const account = getCurrentAccount();
    if (!account) throw redirect({ to: "/login" });
    if (account.role === "admin") throw redirect({ to: "/admin" });
  },
  component: lazyRouteComponent(() => import("./pages/HomePage"), "HomePage"),
});

const LevelPageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/level/$id",
  beforeLoad: () => {
    const account = getCurrentAccount();
    if (!account) throw redirect({ to: "/login" });
    if (account.role !== "student") throw redirect({ to: "/admin" });
  },
  component: lazyRouteComponent(() => import("./pages/LevelPage"), "LevelPage"),
});

const LeaderboardPageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/leaderboard",
  beforeLoad: () => {
    if (!getCurrentAccount()) throw redirect({ to: "/login" });
  },
  component: lazyRouteComponent(
    () => import("./pages/LeaderboardPage"),
    "LeaderboardPage",
  ),
});

const AdminPageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  beforeLoad: () => {
    const account = getCurrentAccount();
    if (!account) throw redirect({ to: "/login" });
    if (account.role !== "admin") throw redirect({ to: "/" });
  },
  component: lazyRouteComponent(() => import("./pages/AdminPage"), "AdminPage"),
});

const routeTree = rootRoute.addChildren([
  LoginPageRoute,
  HomePageRoute,
  LevelPageRoute,
  LeaderboardPageRoute,
  AdminPageRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
