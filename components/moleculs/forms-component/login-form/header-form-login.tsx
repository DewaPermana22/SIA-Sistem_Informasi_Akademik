import { CardHeader } from '@heroui/card'
import Image from 'next/image'
import React from 'react'

const HeaderFormLogin = () => {
    return (
        <CardHeader className="flex gap-1 items-center flex-col relative">
            <Image
                width={75}
                height={75}
                alt="SIM-RPL Logo"
                src="/logo.svg"
                priority
            />
            <div className="flex flex-col justify-center items-center">
                <p className="font-eudo font-bold text-xl text-gray-700">
                    Login SIA-RPL
                </p>
                <p className="text-gray-500 leading-4 text-xs text-center">
                    Masuk ke sistem untuk mengakses fitur lengkap RPL
                </p>
            </div>
        </CardHeader>
    )
}

export default HeaderFormLogin