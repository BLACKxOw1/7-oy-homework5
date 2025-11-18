import React from 'react'
import img1 from '../../images/trend1.svg'
import img2 from '../../images/trend2.svg'
import img3 from '../../images/trend3.svg'
import img4 from '../../images/trend4.svg'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

function UpcomingWebinar() {
  let product = [
    { image: img1, id: 1, title: 'Adobe Illustrator Scretch Course', description: 'More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...' },
    { image: img2, id: 2, title: 'Bootcamp  Vue.js Web Framework', description: 'Learn how to make web application with Vue.js Framework.' },
    { image: img3, id: 3, title: 'Design Fundamentals', description: 'More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...' },
    { image: img4, id: 4, title: 'Ionic - Build iOS, Android & Web...', description: 'More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...' },
  ]

  return (
    <div className='container w-[1200px] mx-auto pt-18 pb-14'>
      <h1 className='font-bold text-[24px] leading-[31px] tracking-normal text-center'>Upcoming Webinar</h1>
      <div className='flex items-start justify-between pt-10'>
        {product.map((item) => {
          return <div key={item.id} className='w-[285px] overflow-hidden'>
            <div className='w-[285px] h-[161px] rounded-[23px]'>
              <img src={item.image} alt="404" className='w-full h-full rounded-[23px]' />
            </div>
            <div>
              <h1 className='pl-[3px] py-1 font-bold text-[16px] leading-[21px] tracking-normal'>{item.title}</h1>
              <div className='flex items-center gap-1 justify-start'>
                <PersonOutlineIcon className='max-w-[18px]'></PersonOutlineIcon>
                <p className='text-[#3DCBB1] font-normal text-[14px] leading-[22px] tracking-normal'>Kitani Studio</p>
              </div>
              <p className='font-normal text-[14px] leading-[18px] text-[#1B1B1BE5] tracking-normal pl-[2px]'>{item.description || `More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...`}</p>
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

export default UpcomingWebinar
