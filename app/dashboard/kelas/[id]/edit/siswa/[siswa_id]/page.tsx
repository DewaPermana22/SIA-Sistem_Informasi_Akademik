'use client'
import React, { useCallback, useRef } from 'react'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute'
import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { Button } from '@heroui/button'
import { Form } from '@heroui/form'
import { ArrowBigLeftDashIcon } from 'lucide-react'
import { useStudentForm } from '@/hooks/student-management/useStudentForm'
import StudentPhotoSection from '@/components/moleculs/forms-component/student-edit-forms/student-photo-section'
import PersonalDataSection from '@/components/moleculs/forms-component/student-edit-forms/personal-data-section'
import ParentDataSection from '@/components/moleculs/forms-component/student-edit-forms/parent-data-section'
import AcademicDataSection from '@/components/moleculs/forms-component/student-edit-forms/academic-data-section'
import ActionButtons from '@/components/moleculs/forms-component/student-edit-forms/action-button'

const page = () => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    formData,
    fileState,
    handleInputChange,
    handleSelectChange,
    handleSubmit,
    handleBack,
    handleFileUpload,
    handleRemovePhoto
  } = useStudentForm()

  const handleFormSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    // handleSubmit()
  }, [handleSubmit])

  return (
    <ProtectedRoute allowedRoles={[2]}>
      <main className="flex flex-col gap-7">
        <div className="flex justify-between items-center">
          <HeaderDashboardPages
            title="Ubah Data Siswa"
            descriptionText="Silahkan perbarui informasi siswa yang diperlukan pada formulir di bawah ini."
          />

          <Button
            className="bg-[var(--blue)] text-white"
            startContent={<ArrowBigLeftDashIcon size={20} />}
            onPress={handleBack}
          >
            Kembali
          </Button>
        </div>

        <Form className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
          <StudentPhotoSection
            previewUrl={fileState.previewUrl}
            onFileUpload={handleFileUpload}
            onRemovePhoto={handleRemovePhoto}
            fileInputRef={fileInputRef}
          />
          <PersonalDataSection
            formData={formData}
            onInputChange={handleInputChange} 
            onSelectChange={handleSelectChange}
          />
          <ParentDataSection
            formData={formData}
            onInputChange={handleInputChange}
          />
          <AcademicDataSection
            angkatan={formData.angkatan}
            onInputChange={handleInputChange}
          />
          <ActionButtons
            onBack={handleBack}
          />
        </Form>
      </main>
    </ProtectedRoute>
  )
}

export default page