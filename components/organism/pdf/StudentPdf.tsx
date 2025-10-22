import { getTodayDate } from '@/libs/utils/get_today_date'
import Image from 'next/image'
import React from 'react'

const StudentPdf = () => {
    return (
        <main>
            <nav className='p-5 flex items-center justify-between'>
                <div className='flex items-center flex-shrink-0'>
                    <object
                        className="max-w-[50px] w-full h-auto object-contain"
                        data="/logo.svg"
                        type=""
                    />
                    <div className="flex flex-col justify-start">
                        <p className="font-bold text-[var(--blue)] text-sm">
                            SIA RPLSMKDJ.
                        </p>
                        <span className="text-xs text-neutral-700">
                            SISTEM INFORMASI AKADEMIK
                        </span>
                    </div>
                </div>

                <div className='flex items-center gap-2'>
                    <p className='text-gray-700 text-sm'>File Generated at :</p>
                    <span className="text-xs text-indigo-600 bg-indigo-100 px-2.5 py-1 rounded-lg font-medium">
                        {getTodayDate()}
                    </span>
                </div>
            </nav>

            <div>
                <div className='border w-fit'>
                    <Image src="/images/anas_fauji.png" alt="student pdf" width={200} height={300} priority />
                </div>
            </div>
        </main>
    )
}

export default StudentPdf