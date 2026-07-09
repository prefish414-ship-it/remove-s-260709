import { createBrowserRouter, RouterProvider } from 'react-router'
import Default from '@/routes/layouts/Default'
import Home from '@/routes/pages/Home'
import About from '@/routes/pages/About'
import Movies from '@/routes/pages/Movies'
import MovieDetails from '@/routes/pages/MovieDetails'
//import SignIn from '@/routes/pages/SignIn'
//import NotFound from '@/routes/pages/NotFound'
import Todos from '@/routes/pages/Todos'
import { requiresAuth, guestOnly, fetchMovieDetails } from './loaders/' //뒤에 index 안써도 됨
import { Loader } from '@/components/Loader'
import { ErrorBoundary } from 'react-error-boundary'
import { dynamic } from './dynamic'

//const Home = lazy(() => import('./pages/Home'))
//const About = lazy(() => import('./pages/About'))
//const Movies = lazy(() => import('./pages/Movies'))
//const MovieDetails = lazy(() => import('./pages/MovieDetails'))
const NotFound = dynamic(() => import('./pages/NotFound'))
const SignIn = dynamic(() => import('./pages/SignIn'))
//const Todos = lazy(() => import('./pages/Todos'))

const router = createBrowserRouter([
  {
    element: <Default />,
    children: [
      {
        path: '/', //http://localhost:5173/
        element: <Home />
      },
      {
        path: '/about', //http://localhost:5173/about
        loader: requiresAuth,
        element: <About />
      },
      //{
      //  path: '/movies', //http://localhost:5173/movies
      //  loader: requiresAuth,
      //  element: <Movies />
      //},
      // {
      //  path: '/movies/:movieId',
      //  loader: fetchMovieDetails,
      //  element: <MovieDetails />
      //},
      // {
      //   path: '/signin',
      //   loader: guestOnly,
      //   element: <SignIn />
      // }
      {
        loader: requiresAuth,
        children: [
          {
            path: '/movies', // http://localhost:5173/movies
            element: <Movies />,
            children: [
              {
                path: '/movies/:movieId', // http://localhost:5173/movies/tt12345678
                loader: fetchMovieDetails,
                element: <MovieDetails />
              }
            ]
          },

          {
            path: '/todos',
            element: <Todos />
          }
        ]
      },
      {
        path: '/signin',
        loader: guestOnly,
        element: <SignIn />
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default function Router() {
  return <RouterProvider router={router} />
}
