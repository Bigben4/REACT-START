import { useState } from 'react'
import './App.css'
import landing from './components/Landing';
import minecraft from './assets/minecraft.jpg'

function App() {

  return (
    <>
      <div className='h-dvh' style={{backgroundImage: `url(${minecraft})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <nav className=' max-w-svw overflow-hidden'>
        <div className='max-w-7xl  mx-auto px-4 sm:px-6 '>
          <div className='flex justify-between items-center h-16 bg-amber-200'>

            {/* logo */}
          <div className='  flex text-2xl font-bold text-red-300 min-w-5/10 justify-center   '>
              Ndille
            </div>
            
            {/* destop menu */}
          <div className='flex   items-center justify-center  space-x-7 text-red-300 min-w-5/10 font-extrabold w-full  '>
            <p className=' hover:text-pink-400'>Home</p>
            <p className=' hover:text-pink-400'>About</p>
            <p className=' hover:text-pink-400'>Sevice</p>
            <p className=' hover:text-pink-400'>Contact</p>
          </div>
          </div>
          </div>
      </nav>
      <section className='flex p-10  h-dvh  space-x-4 border-2 ' >

        <div className=' h-screen bg-cover bg-no-repeat '>
          
       </div>

      </section>
     </div>
     </>
   
  );
}

export default App
