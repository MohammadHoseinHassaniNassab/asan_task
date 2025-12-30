import ReactDOM from 'react-dom/client'
import './index.css'
import { Outlet, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Landing from './Pages/Landing.jsx'
import Header from './Components/Header.jsx'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import Tasks from './Pages/Tasks.jsx'
import Projects from './Pages/Projects.jsx'
import Report from './Pages/Report.jsx'

const Layout = () => {
  return (
    <div className='flex'>
      <Header />
    </div>
  )
}

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Landing />,
    }, {
      path: '/Login',
      element: <Login />,
    }, {
      path: '/Register',
      element: <Register />,
    }, {
      path: '/UserPanel',
      element: <Layout />,
      children: [
        {
          path: '/UserPanel/Projects',
          element: <Projects />,
        },
        {
          path: '/UserPanel/Tasks',
          element: <Tasks />,
        },
        {
          path: '/UserPanel/Report',
          element: <Report />,
        }
      ]
    }

  ]
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
