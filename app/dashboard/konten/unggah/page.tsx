'use client'
import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute'
import { Button } from '@heroui/button'
import { ArrowBigLeftDash } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  }

  return (
    <ProtectedRoute allowedRoles={[2]} fallback={<div>Loading...</div>}>
        <main>
          <div className='flex justify-between items-center'>
            <HeaderDashboardPages title='Unggah Konten' descriptionText='Unggah konten untuk siswa anda' />
            <Button startContent={
              <ArrowBigLeftDash size={20}/>
            } onPress={handleBack} className='bg-[var(--blue)] text-white'>Kembali</Button>
          </div>
        </main> 
    </ProtectedRoute>
  )
}

export default page