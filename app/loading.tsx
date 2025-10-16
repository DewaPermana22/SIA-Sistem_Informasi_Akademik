import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='flex items-center flex-col flex-shrink-0'>
        <div>
          <Image src={'/logo.svg'}
            width={160}
            height={160}
            className='max-w-[80px] w-full h-auto object-contain'
            priority
            alt='logo-sia-rpl' />
        </div>

        <div className="flex flex-col justify-center mt-4">
          <p className="font-bold text-lg text-center text-[var(--blue)]">
            SIA RPLSMKDJ.
          </p>
          <span className="font-semibold text-neutral-700">
            SISTEM INFORMASI AKADEMIK
          </span>
        </div>

        <p className='text-gray-600 text-sm pt-3 animate-pulse'>Sedang Memuat...</p>
        <div className='flex gap-1.5 mt-6'>
          <div className='w-2 h-2 bg-[var(--blue)] rounded-full animate-bounce' style={{ animationDelay: '0ms' }}></div>
          <div className='w-2 h-2 bg-[var(--blue)] rounded-full animate-bounce' style={{ animationDelay: '150ms' }}></div>
          <div className='w-2 h-2 bg-[var(--blue)] rounded-full animate-bounce' style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  )
}

export default page