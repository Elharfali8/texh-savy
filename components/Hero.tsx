import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import heroImg from '@/public/assets/hero.svg'

const Hero = () => {
  return (
      <section className="h-full w-full grid place-items-center" >
              <div className='container mx-auto px-4  flex justify-center  lg:justify-between items-center  '>
              <div className=''>
                  <h1 className='text-4xl lg:text-5xl text-center lg:text-start font-bold mb-2'>
                      Frontend Web Developer
                  </h1>
                  <h3 className='text-center lg:text-start text-2xl lg:text-3xl'>Build High-Converting Landing Pages for Your Business</h3>
                  {/* CTA Buttons */}
                    <div className="flex gap-4 flex-wrap mt-6 justify-center lg:justify-start">
                        <Link href="#contact" className="btn-primary">
                        Get Started
                        </Link>

                        <Link
                            href="#features"
                            className="px-6 py-2 rounded-lg border border-gray-300 font-medium hover:bg-gray-100 transition"
                        >
                        View Features
                        </Link>
                    </div>
              </div>
              {/* -------------------- */}
              <div className=' hidden lg:grid place-items-center  '>
                  <Image src={heroImg} alt='hero image' className='w-full h-full max-w-lg '/>
              </div>
              </div>
         
    </section>
  )
}

export default Hero

//  <div className="container mx-auto px-4  flex flex-col items-center text-center ">
//               {/* Badge */}
//         <span className="mb-4 inline-block rounded-full bg-[#4F46E5]/10 px-4 py-1 text-sm font-medium text-[#4F46E5]">
//           Frontend Web Developer
//         </span>

//         {/* Title */}
//         <h1 className="gradient-title mb-6 max-w-4xl">
//           Build High-Converting Landing Pages for Your Business
//         </h1>

//         {/* Subtitle */}
//         <p className="max-w-2xl text-gray-600 text-lg mb-8">
//           I design and develop fast, responsive, and modern landing pages using
//           Next.js, Tailwind CSS, and clean UI/UX principles.
//         </p>

//         {/* CTA Buttons */}
//         <div className="flex gap-4 flex-wrap justify-center">
//           <Link href="#contact" className="btn-primary">
//             Get Started
//           </Link>

//           <Link
//             href="#features"
//             className="px-6 py-2 rounded-lg border border-gray-300 font-medium hover:bg-gray-100 transition"
//           >
//             View Features
//           </Link>
//         </div>
//           </div>