import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute'
import { Button } from '@heroui/button'
import { ArrowBigLeftDash } from 'lucide-react'
import React from 'react'

const page = () => {
  return (
    <ProtectedRoute allowedRoles={[2]}>
        <main>
            <div className='flex justify-between items-center'>
                <HeaderDashboardPages title='Pengumuman Siswa' descriptionText='Kelola pengumuman untuk siswa anda' />
                <Button startContent={
                    <ArrowBigLeftDash size={20}/>
                } className='bg-[var(--blue)] text-white'>Kembali</Button>
            </div>
        </main>
    </ProtectedRoute>
  )
}

export default page