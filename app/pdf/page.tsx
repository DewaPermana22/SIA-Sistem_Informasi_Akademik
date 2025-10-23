'use client'
import StudentPdf from '@/components/organism/pdf/StudentPdf'
import { useDetailDataSiswa } from '@/hooks/datasource/siswa/useDetailDataSiswa'
import React from 'react'

const Page = () => {
  const { detailDataSiswa, isErrorDetailSiswa, isLoadingDetailSiswa, errorDetailSiswa } = useDetailDataSiswa(20);
  
  console.log('Data siswa:', detailDataSiswa)
  console.log('Is Loading:', isLoadingDetailSiswa)
  
  // Handle loading state
  if (isLoadingDetailSiswa) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '5px solid #f3f3f3',
          borderTop: '5px solid #2563eb',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ color: '#6b7280' }}>Loading data siswa...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }
  
  // Handle error state
  if (isErrorDetailSiswa) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <p style={{ color: '#dc2626', fontSize: '16px' }}>Error loading data: {errorDetailSiswa?.message}</p>
      </div>
    )
  }
  
  // Handle no data
  if (!detailDataSiswa) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <p style={{ color: '#6b7280' }}>Data siswa tidak ditemukan</p>
      </div>
    )
  }
  
  // Render PDF when data is ready
  return (
    <>
      <StudentPdf studentData={detailDataSiswa} />
    </>
  )
}

export default Page