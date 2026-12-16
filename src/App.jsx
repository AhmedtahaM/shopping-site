

import './App.css'



import { createBrowserRouter, Navigate, RouterProvider, useParams } from "react-router-dom"

// Old link: /prodactDitals/:id now goes to /productDetails/:id
function OldProductDetailsRedirect() {
  const { id } = useParams();
  return <Navigate to={`/productDetails/${id}`} replace />;
}

import NotFound from './componant/notfound/Notfound';
import Register from './componant/register/register';
import Login from './componant/login/login';
import  { Toaster } from 'react-hot-toast';
import Home from './componant/home/home';

import Layout from './componant/layout/Layout';
import ProtectedRoute from './componant/protectedroute/protectedroute';


import Cart from './componant/cart/cart';
import PDitals from './componants/pDitals/pDitals';
import ForgotPassword from './componants/forgetPassword/forgetPassword';

import Verfycode from './componants/verfycode/verfycode';
import Box from './componants/Box/Box';
import CartContextProvider from './Context/cartContext/cartContext';
import Lodar2 from './componants/lodar/lodar2';
import ProdactHome from './componants/prodactHome/prodactHome';
import Categories from './componants/categories/categories';

import AcountContextProvider from './Context/AcountContext';

import WishContextProvider from './Context/wishContext/wishContext';
import Wishlist from './componant/wishlist/wishlist';
import Lodarwish from './componants/lodar/lodarwish';
import Brandes from './componant/brands/Brandes';
import ChikOut from './componant/ChikOut/ChikOut';


function App() {
  
let x= createBrowserRouter(
[
  { path: '', element: <Layout/>, children:[
    {index: true ,element: <Home/>
      
     },

    { path: 'cart',element: <ProtectedRoute>
      <Cart/>
    </ProtectedRoute>},
    { path: 'productDetails/:id',element: <PDitals/>},
    { path: 'prodactDitals/:id',element: <OldProductDetailsRedirect/>},
    { path: 'cart.',element: <ProtectedRoute>
      <Lodar2/>
    </ProtectedRoute>},


    { path: 'products',element: <ProdactHome withSearch/>},
    { path: 'prodact',element: <Navigate to="/products" replace/>},
    { path: 'Wishlist',element: <ProtectedRoute>
<Wishlist/>
    </ProtectedRoute>},
    { path: 'Categories',element: <Categories/>},
    { path: 'Wishlist.',element: <ProtectedRoute>
  <Lodarwish/>
    </ProtectedRoute>},
    { path: 'brands',element: <Brandes/>},
    { path: 'Brandes',element: <Navigate to="/brands" replace/>},
    { path: 'checkout',element: <ProtectedRoute>
  <ChikOut/>
    </ProtectedRoute>},
    { path: 'ChikOut',element: <Navigate to="/checkout" replace/>},



    { path: 'verify-code',element: <Verfycode/>},
    { path: 'Verfycode',element: <Navigate to="/verify-code" replace/>},

    { path: 'reset-password',element: <Box/>},
    { path: 'resitepassword',element: <Navigate to="/reset-password" replace/>},
    { path: 'forget',element: <ForgotPassword/>},
    { path: 'login',element: <Login/>},
    { path: 'register',element: <Register/>},
    { path: '*',element: <NotFound/>},

  ]}
]
 )

  return (
    
 <AcountContextProvider>
<CartContextProvider>
<WishContextProvider>
<Toaster/>

  <RouterProvider router={x}>

 </RouterProvider>
</WishContextProvider>
</CartContextProvider>
 </AcountContextProvider>



  )
}

export default App
