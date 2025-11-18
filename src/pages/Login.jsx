import React from 'react'
import loginImg from '../images/Placeholder 1.svg'
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import FacebookIcon from '@mui/icons-material/Facebook';
import AppleIcon from '@mui/icons-material/Apple';
import GoogleIcon from '@mui/icons-material/Google';
import ReplyAllIcon from '@mui/icons-material/ReplyAll';
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const fakeToken = "123456789";
    localStorage.setItem("token", fakeToken);

    window.location.href = "/profile";
  };

  return (
    <div className='w-full h-screen flex items-center justify-center bg-black relative'>
      <div className='h-[550px] w-[800px] bg-[#FFFFFF] rounded-[8px] flex shadow-xl'>
        <div className='flex-1'>
          <img src={loginImg} alt="404" />
        </div>

        <div className='flex-1 max-h-[550px] max-w-[400px] border-t border-b border-r border-gray-200 rounded-tr-[8px] rounded-br-[8px]'>

          <form onSubmit={handleLogin} className='px-[24px] pt-[34px]'>

            <div className='flex gap-[7px] items-center'>
              <div className='overflow-hidden w-[34px] h-[34px] rounded-full bg-[#3DCBB1] text-white font-black text-center text-[30px] leading-[40px] tracking-normal'>m</div>
              <h1 className='font-extrabold text-[14px] leading-[18px] tracking-normal text-[#000000]'>MyCourse.io</h1>
            </div>

            <p className='text-[16px] leading-[24px] tracking-normal text-[#1B1B1B99] pt-2 pb-6'>
              Join us and get more benefits. We promise to keep your data safely.
            </p>

            <div className="relative w-[352px] h-[41px]">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-md py-2.5 pl-4 pr-10 focus:outline-none border-none bg-[#F9F9F9E5]"
                required
              />
              <span className="absolute right-3 top-2 text-gray-500">
                <EmailIcon />
              </span>
            </div>

            <div className="relative w-[352px] h-[41px] pt-2 pb-14">
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-md py-2.5 pl-4 pr-10 focus:outline-none border-none bg-[#F9F9F9E5]"
                required
              />
              <span className="absolute right-3 top-4 text-gray-500">
                <LockIcon />
              </span>
            </div>

            <button
              type="submit"
              className='cursor-pointer w-[352px] h-[41px] bg-[#3DCBB1] rounded-[14px] text-white font-bold text-[16px] leading-[21px]'
            >
              Login
            </button>

            <p className='my-4 text-center text-black text-[14px]'>
              or you can
            </p>

            <button className='cursor-pointer w-[352px] h-[41px] bg-[#4267B2] rounded-[14px] text-white font-bold flex items-center justify-center gap-2'>
              <FacebookIcon /> Continue with Facebook
            </button>

            <button className='cursor-pointer w-[352px] h-[41px] bg-[#1B1B1B] rounded-[14px] text-white font-bold my-2 flex items-center justify-center gap-2'>
              <AppleIcon /> Continue with Apple
            </button>

            <button className='cursor-pointer w-[352px] h-[41px] border border-[#1917174a] rounded-[14px] text-black font-bold flex items-center justify-center gap-2'>
              <GoogleIcon /> Continue with Google
            </button>

            <div className='flex justify-center items-center pt-6'>
              <p className='text-[#1B1B1B99] text-[14px]'>Need an Account?</p>
              <p className='text-[#3DCBB1] font-bold text-[12px] cursor-pointer pl-[1px] underline'>Sign Up</p>
            </div>
          </form>

        </div>
      </div>
      <div className='absolute bg-white top-25 left-70 py-1 rounded-2xl cursor-pointer px-2' onClick={() => navigate(-1)}><button className='flex items-center justify-center cursor-pointer' onClick={() => navigate(-1)}><ReplyAllIcon /> Back</button></div>
    </div>
  )
}

export default Login
