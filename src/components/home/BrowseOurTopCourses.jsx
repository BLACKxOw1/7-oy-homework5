import React from 'react'
import img1 from '../../images/Placeholder1.svg'
import img2 from '../../images/Placeholder2.svg'
import img3 from '../../images/Placeholder3.svg'
import img4 from '../../images/Placeholder4.svg'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';

function BrowseOurTopCourses() {
  let images = [
    { image: img1, id: 1 },
    { image: img2, id: 2 },
    { image: img3, id: 3 },
    { image: img4, id: 4 },
  ]

  return (
    <div className='container w-[1200px] mx-auto pt-30'>
      <h1 className='font-bold text-[24px] leading-[31px] tracking-normal text-center'>Browse Our Top Courses</h1>
      <ul className='flex gap-6 items-center justify-center pt-4'>
        <li className='font-normal text-[16px] leading-[24px] tracking-normal cursor-pointer border-b-[2px] border-white hover:border-b-[2px] hover:border-[#3DCBB1] transition'>Design</li>
        <li className='font-normal text-[16px] leading-[24px] tracking-normal cursor-pointer border-b-[2px] border-white hover:border-b-[2px] hover:border-[#3DCBB1] transition'>Developer</li>
        <li className='font-normal text-[16px] leading-[24px] tracking-normal cursor-pointer border-b-[2px] border-white hover:border-b-[2px] hover:border-[#3DCBB1] transition'>Business</li>
        <li className='font-normal text-[16px] leading-[24px] tracking-normal cursor-pointer border-b-[2px] border-white hover:border-b-[2px] hover:border-[#3DCBB1] transition'>Marketing</li>
        <li className='font-normal text-[16px] leading-[24px] tracking-normal cursor-pointer border-b-[2px] border-white hover:border-b-[2px] hover:border-[#3DCBB1] transition'>Photography</li>
      </ul>
      <div className='flex items-center justify-between pt-8'>
        {images.map((item) => {
          return <div key={item.id}>
            <div className='w-[285px] h-[161px] rounded-[23px]'>
              <img src={item.image} alt="404" className='w-full h-full rounded-[23px]' />
            </div>
            <div>
              <h1 className='pl-[3px] py-1 font-bold text-[16px] leading-[21px] tracking-normal'>Adobe Illustrator Scretch Course</h1>
              <div className='flex items-center gap-1 justify-start'>
                <PersonOutlineIcon className='max-w-[18px]'></PersonOutlineIcon>
                <p className='text-[#3DCBB1] font-normal text-[14px] leading-[22px] tracking-normal'>Kitani Studio</p>
              </div>
              <div>
                <StarIcon className='text-[#FFD130] max-w-4'></StarIcon>
                <StarIcon className='text-[#FFD130] max-w-4'></StarIcon>
                <StarIcon className='text-[#FFD130] max-w-4'></StarIcon>
                <StarIcon className='text-[#FFD130] max-w-4'></StarIcon>
                <StarHalfIcon className='text-[#FFD130] max-w-4'></StarHalfIcon><span className='text-[#1B1B1B99] pl-[3px] font-normal text-[14px] leading-[18px] tracking-normal'>(1.2K)</span>
              </div>
              <div className='flex items-center gap-1 pl-[1px]'>
                <div className='text-[#1B1B1BE5] font-bold text-[20px] leading-[26px] tracking-normal'>$24.92</div>
                <div className='text-[#1B1B1B99] font-normal text-[16px] leading-[24px] tracking-normal'>$32.90</div>
              </div>
            </div>
          </div>
        })}
      </div>
    </div>
  )
}

export default BrowseOurTopCourses
