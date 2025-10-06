import React from 'react'
import Image from 'next/image'

const BrandLogo = () => {
  return (
    <Image 
      src="/logo.svg" 
      alt="Brand Logo"
      width={45}  // required
      height={50}  // required
      priority
    />
  )
}

export default BrandLogo