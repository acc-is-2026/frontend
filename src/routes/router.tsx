import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "@/layouts/MainLayout";
import AuthLayout from "@/layouts/AuthLayout";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";
import NotFound from "@/pages/notFound/NotFound";
import { Home } from "@/pages/home/Home";
import List from "@/pages/list/List";
import Watchlist from "@/pages/watchlist/Watchlist";
import { Search } from "@/pages/search/Search";
import Profile from "@/pages/profile/Profile";
import MovieDetails from "@/pages/movie/MovieDetails";
import CollectionDetails from "@/pages/collection/CollectionDetails";
import ShowDetails from "@/pages/tv/ShowDetails";
import EpisodeDetails from "@/pages/tv/EpisodeDetails";
import Landing from "@/pages/landing/Landing";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "list",
            element: <List />,
          },
          {
            path: "watchlist",
            element: <Watchlist />,
          },
          {
            path: "search",
            element: <Search />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "movie/:id",
            element: <MovieDetails />,
          },
          {
            path: "tv/:id",
            element: <ShowDetails />,
          },
          {
            path: "tv/:id/season/:season/episode/:episode",
            element: <EpisodeDetails />,
          },

          {
            path: "collection/:id",
            element: <CollectionDetails />,
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> },
    ],
  },
  { path: "/welcome", element: <Landing /> },
  { path: "*", element: <NotFound /> },
]);

export default router;
