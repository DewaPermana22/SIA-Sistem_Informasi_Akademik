'use client'
import HeaderFormLogin from '@/components/moleculs/forms-component/login-form/header-form-login'
import LoginForm from '@/components/organism/form/login-form'
import { Card, CardBody } from '@heroui/react'
const page = () => {
  return (
    <main className="min-h-screen flex justify-center items-center p-4">
      <Card className="flex py-5 relative max-w-sm flex-col px-5 justify-center items-center w-full">
        <HeaderFormLogin />
        <CardBody className="mt-6 w-full">
          <LoginForm />
        </CardBody>
      </Card>
    </main>
  )
}

export default page