import React from 'react'
import mainicon from '../../assets/icons/Logo.png'

const Loginpage = () => {
  return (
    <div className=' '>
      <div className=' bg-black '>
        <div className='h-[90vh] bg-white w-auto '>
            <div className='flex items-center  '>
                <img className='h-[5vh] w-[3vw]' src={mainicon} alt="" />
                <h1 className='  font-serif size-10 text-[30px] '>HS</h1>
            </div>
            <div className='  ml-7'>
            <div>
              <div className='flex mt-10'>
                <p className='font-serif text-[40px] font-bold'>
                  Sign in
                </p>
              </div>
              <div className='flex items-center mt-5 gap-2'>
                <p className='text-gray-400'>Don’t have an account?</p>
                <span className='border-b-black border-b-2'> Create now</span>
              </div>
              <div>
               <div className='flex mt-8'>
                <form action="" className='flex-col'>
                  <label htmlFor="" className=' flex text-gray-400 justify-start ml-1 ' > E-mail</label>
                  <input className='border-gray-400 border-2 rounded-md w-[30vw] h-[5vh] mt-2  ' type="text" placeholder='example@gmail.com' />
                  <br />
                  <br />
                  <label htmlFor="" className=' flex text-gray-400 justify-start ml-1 ' > Password</label>
                  <input className='border-gray-400 border-2 rounded-md w-[30vw] h-[5vh] mt-2  ' type="password" placeholder='@#*%'  />
                  <br />
                  <input type="checkbox" />
                </form>
               </div>
              </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Loginpage;
