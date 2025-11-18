import React from 'react'

function Top() {
  return (
        <div className='relative'>
      <div className="w-full h-64 bg-cover bg-center homebg">
      </div>

      <div className='absolute top-50 left-1/2 -translate-x-1/2'>
        <h1 className='font-bold text-[48px] leading-[62px] tracking-normal text-center text-white'>Learn something new everyday.</h1>
        <p className='font-normal text-[24px] leading-[36px] tracking-normal text-[#F9F9F9E5] text-center'>Become professionals and ready to join the world.</p>
      </div>

      <div className='flex flex-col bg-white rounded-[23px] w-[1200px] h-[170px] mx-auto absolute top-140 left-1/2 -translate-x-1/2 shadow-sm'>
        <h1 className='px-8 font-bold text-[20px] leading-[30px] tracking-normal text-black pt-8 pb-4'>What do you want to learn?</h1>

        <div className='flex items-center gap-[24px] px-8'>
          <div className='flex gap-[24px] items-center'>
            <input
              type="text"
              placeholder="Find courses, skills, software, etc"
              className="font-normal text-[16px] leading-[24px] tracking-normal w-[389px] border rounded-md py-4 pl-4 pr-10 focus:outline-none focus:ring-none border-none bg-[#F9F9F9E5]"
            />
            <input
              type="text"
              placeholder="Categories"
              className="font-normal text-[16px] leading-[24px] tracking-normal w-[248px] border rounded-md py-4 pl-4 pr-10 focus:outline-none focus:ring-none border-none bg-[#F9F9F9E5]"
            />
            <input
              type="text"
              placeholder="Topic"
              className="font-normal text-[16px] leading-[24px] tracking-normal w-[248px] border rounded-md py-4 pl-4 pr-10 focus:outline-none focus:ring-none border-none bg-[#F9F9F9E5]"
            />
          </div>

          <button className='bg-[#3DCBB1] rounded-[18px] py-3 px-14 text-white font-bold text-[20px] leading-[26px] tracking-normal cursor-pointer'>Search</button>
        </div>
      </div>

    </div>
  )
}

export default Top
