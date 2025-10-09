import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute'
import TablePengumuman from '@/components/organism/tables/table-pengumuman'
import { Button } from '@heroui/button'
import { ArrowBigLeftDash } from 'lucide-react'
import React from 'react'

const page = () => {
  return (
    <ProtectedRoute allowedRoles={[2]}>
      <main className='flex flex-col gap-7'>
        <HeaderDashboardPages title='Pengumuman Siswa' descriptionText='Buat Pengumuman untuk siswa di kelas yang anda ajar!' />
        <TablePengumuman/>
      </main>
    </ProtectedRoute>
  )
}

export default page