import React from 'react'
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';

function Footer() {
  return (
    <div className='bg-[#1B1B1B]'>
      <div className='container w-[1200px] mx-auto h-[302px] flex flex-col justify-center'>
        <div className='flex justify-between items-start'>
          <div className='flex gap-[7px] items-center cursor-pointer'>
            <div className='overflow-hidden w-[43px] h-[43px] rounded-full bg-[#3DCBB1] text-white font-black text-center text-[38.71px] leading-[50.8px] tracking-normal'>m</div>
            <h1 className='font-extrabold text-[17.79px] leading-[23.34px] tracking-normal text-[white]'>MyCourse.io</h1>
          </div>
          <ul className='flex flex-col gap-4'>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Web Programming</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Mobile Programming</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Java Beginner</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>PHP Beginner</li>
          </ul>
          <ul className='flex flex-col gap-4'>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Adobe Illustrator</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Adobe Photoshop</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Design Logo</li>
          </ul>
          <ul className='flex flex-col gap-4'>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Writing Course</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Photography</li>
            <li className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Video Making</li>
          </ul>
        </div>

        <div className='bg-[#F9F9F9E5] h-[1px] w-full mt-15 opacity-20'></div>

        <div className='flex items-center justify-between pt-6'>
          <p className='text-white font-normal text-[16px] leading-[21px] tracking-normal cursor-pointer hover:underline opacity-70 transition'>Copyright © MyCourse.io 2024. All Rights Reserved</p>
          <div className='flex gap-6'>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TwitterIcon className='text-[#F9F9F999] cursor-pointer' />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon className='text-[#F9F9F999] cursor-pointer' />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon className='text-[#F9F9F999] cursor-pointer' />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
