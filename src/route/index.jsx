import {createBrowserRouter} from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import Login from '../pages/Login';
import SearchPage from '../pages/SearchPage';
import Register from "../pages/Register";
import ForgotPage from '../pages/ForgotPage';
import VerifyOtpPage from "../pages/VerifyOtpPage";
import Resetpassword from '../pages/resetpassword';
const router = createBrowserRouter([
  {
    path :"/",
    element : <App/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      {
        path : "/search",
        element:<SearchPage/>
      },
      {
        path:"login",
        element:<Login/>
      },
      {
        path:"register",
        element:<Register/>
      },
      {
        path:"forgot-password",
        element:<ForgotPage/>
      },
      {
        path:"verify-otp",
        element:<VerifyOtpPage/>
      },
      {
        path:"reset-password",
        element:<Resetpassword/>
      },
    ]
  }
])

export default router;