import React, { useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import AccountCircleIcon from '../images/images.png';

function MyAccount() {
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem("profileImage", reader.result);
      window.location.reload();
    };
    reader.readAsDataURL(file);
  };

  const profileImg = localStorage.getItem("profileImage");

  return (
    <div>
      <Header />
      <div className='pb-[124px]'>
        <h1 className='text-center pt-[48px] font-bold text-[20px] leading-[26px] tracking-normal text-black'>My Account</h1>

        <ul className='flex gap-8 pt-[16px] justify-center'>
          <li className='cursor-pointer border-b-[2px] border-transparent font-normal text-[16px] leading-[24px] hover:border-[#3DCBB1]'>Profile</li>
          <li className='cursor-pointer border-b-[2px] border-transparent font-normal text-[16px] leading-[24px] hover:border-[#3DCBB1]'>Personalisation</li>
          <li className='cursor-pointer border-b-[2px] border-transparent font-normal text-[16px] leading-[24px] hover:border-[#3DCBB1]'>Account</li>
          <li className='cursor-pointer border-b-[2px] border-transparent font-normal text-[16px] leading-[24px] hover:border-[#3DCBB1]'>Payment Methods</li>
          <li className='cursor-pointer border-b-[2px] border-transparent font-normal text-[16px] leading-[24px] hover:border-[#3DCBB1]'>Notifications</li>
          <li className='cursor-pointer border-b-[2px] border-transparent font-normal text-[16px] leading-[24px] hover:border-[#3DCBB1]'>Privacy</li>
        </ul>

        <div className='w-[80px] h-[80px] mx-auto bg-gray-300 rounded-full relative mt-[40px] profile-img'>
          <img
            src={profileImg || AccountCircleIcon}
            alt="404"
            className='w-[80px] h-[80px] rounded-full border-[1px] border-gray-300 object-cover'
          />

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleImageUpload}
          />

          <PhotoCameraIcon
            className='cursor-pointer absolute top-14 right-1'
            onClick={() => fileInputRef.current.click()}
          />
        </div>

        <div className='w-[587px] mx-auto flex flex-col gap-4 pt-[32px]'>
          <div>
            <p className='text-[#1B1B1B99] text-[14px] pb-1'>First Name</p>
            <input type="text" placeholder="Enter Name"
              className="w-full py-2.5 pl-4 border-b-[2px] border-[#1B1B1B1A] bg-[#f9f9f988] focus:outline-none"
            />
          </div>
          <div>
            <p className='text-[#1B1B1B99] text-[14px] pb-1'>Last Name</p>
            <input type="text" placeholder="Enter Surname"
              className="w-full py-2.5 pl-4 border-b-[2px] border-[#1B1B1B1A] bg-[#f9f9f988] focus:outline-none"
            />
          </div>

          <input
            type="text"
            placeholder="Headline"
            className="w-full py-2.5 pl-4 border-b-[2px] border-[#1B1B1B1A] bg-[#f9f9f988] focus:outline-none"
          />

          <div>
            <p className='text-[#1B1B1B99] text-[14px] pb-1'>Language</p>
            <select className="w-full py-2.5 pl-4 border-b-[2px] border-[#1B1B1B1A] bg-[#f9f9f988] text-[#1B1B1B99] focus:outline-none">
              <option>English</option>
              <option>Uzbek</option>
              <option>Russian</option>
              <option>Korean</option>
            </select>
          </div>

          <div>
            <p className='text-[#1B1B1B99] text-[14px] pb-1'>About You</p>
            <input type="text" placeholder="About You"
              className="w-full py-2.5 pl-4 border-b-[2px] border-[#1B1B1B1A] bg-[#f9f9f988] focus:outline-none"
            />
          </div>

          <div className='mx-auto pt-[54px]'>
            <button className='h-[41px] w-[179px] bg-[#3DCBB1] rounded-[14px] text-white font-bold text-[16px] cursor-pointer'>Save</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default MyAccount
