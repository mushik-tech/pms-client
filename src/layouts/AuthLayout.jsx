import React from 'react';
import Logo from '../components/Logo/Logo';
import { Outlet } from 'react-router';
import authImage from '../assets/authImage.png'
import NavBar from '../pages/Shared/NavBar/NavBar';
import Footer from '../pages/Shared/Footer/Footer'
const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto rounded-2xl'>
            <NavBar></NavBar>
  
            <div className='flex items-center bg-base-100 rounded-2xl'>
                <div className='flex-1'>
                    <Outlet></Outlet>
                </div>
                <div className='flex-1 bg-[#FAFDF0] h-160 rounded-2xl'>
                    <img src={authImage} alt="" />
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default AuthLayout;