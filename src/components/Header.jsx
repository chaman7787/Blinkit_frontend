import React, { use } from 'react'
import logo from '../assets/logo.png';
import Search from './Search';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaRegUserCircle } from "react-icons/fa";
import useMobile from '../hooks/useMobile';
import { BsCart4 } from "react-icons/bs";
import {useSelector} from 'react-redux';
function Header() {
  const [isMobile] = useMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const isSearchPage = location.pathname === '/search'
  const user = useSelector((state)=>state?.user)
  console.log(user,"user from store")


  const redirectToLogin = ()=>{
    navigate("/login");
  }

  return (
    <>
      <header className='h-24 lg:h-20 lg:shadow-md sticky top-0 z-40 flex flex-col justify-center gap-1 bg-white'>

        {
          !(isSearchPage && isMobile) && (
            <div className='container mx-auto items-center  flex px-2 justify-between'>
              {/**logo */}
              <Link to={"/"} className=' flex justify-center items-center'>
                <img src={logo} alt="" width={150} height={50} className="hidden lg:block" />

                <img src={logo} alt="" width={120} height={50} className="lg:hidden" />
              </Link>

              <div className='hidden lg:block '>
                <Search className="w-5 h-5 text-gray-400 mr-3" />
              </div>

              <div className=''>
                <button className='text-neutral-500 lg:hidden'>
                  <FaRegUserCircle size={24} />
                </button>
                <div className='hidden lg:flex  items-center gap-3 cursor-pointer hover:text-green-600'>
                  <button onClick={redirectToLogin} >Login</button>
                  <button className='flex items-center gap-2 bg-green-700 rounded px-2 py-1 
                   text-white'>
                    <div className=' font-semibold animate-bounce'>
                      <BsCart4 size={25}/>
                    </div>
                    <div>
                      <p>My Cart</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )
        }


        <div className='container mx-auto px-2 lg:hidden'>
          <Search />
        </div>


      </header>
    </>
  )
}

export default Header
