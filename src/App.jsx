import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Layout from './AppLayout/Layout';
import Home from './pages/Home';
import Details from './pages/Details';
import CartPage from './pages/CartPage';
import Products from './pages/Products';
import Contact from './pages/Contact';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "products",
          element: <Products/>,
        },
        {
          path: "products/:id",
          element: <Details />,
        },
        {
          path: "cart",
          element: <CartPage />,
        },
        {
          path:"contact",
          element:<Contact/>
        }
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
