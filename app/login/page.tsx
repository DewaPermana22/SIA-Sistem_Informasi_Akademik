'use client'
import React from 'react'
import { Button, Card, CardBody, CardFooter, CardHeader, Form, Input } from '@heroui/react'
import { EyeClosedIcon, EyeIcon } from 'lucide-react'
import Image from 'next/image'
import { useAuthMutation } from '@/hooks/mutation/authtentication-mutation'

const layout = () => {
  const errors: string[] = [];
  const [password, setPassword] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [submited, setSubmited] = React.useState<null | Record<string, FormDataEntryValue>>(null);
  const loginMutation = useAuthMutation();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as {
      email: string
      password: string
    }
    loginMutation.mutate(data)
    setSubmited(data);
  };


  if (password.length < 4) {
    errors.push("Password must be 4 characters or more.");
  }
  // if ((password.match(/[A-Z]/g) || []).length < 1) {
  //   errors.push("Password must include at least 1 upper case letter");
  // }
  // if ((password.match(/[^a-z0-9]/gi) || []).length < 1) {
  //   errors.push("Password must include at least 1 symbol.");
  // }

  // const validateEmail = (email: string) => email.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i);

  // const isInvalidEmail = React.useMemo(() => {
  //   if (email === "") return false;

  //   return validateEmail(email) ? false : true;
  // }, [email]);


  const [passwordVisible, setPasswordVisible] = React.useState<boolean>(false);
  const clickShowPassword = () => setPasswordVisible(!passwordVisible);
  return (
    <main className='min-h-screen flex justify-center items-center p-4'>
      <Card className='flex py-5 relative max-w-sm flex-col px-5 justify-center items-center w-full'>
        <CardHeader className="flex gap-1 items-center flex-col relative">
          <Image
            width={75}
            height={75}
            alt="logo"
            objectPosition='center'
            src={'/logo.svg'}
          />
          <div className="flex flex-col justify-center items-center">
            <p className="font-eudo font-bold text-xl text-gray-700">
              Login SIM-RPL
            </p>
            <p className="text-[var(--gray-3)] leading-4 text-xs text-center">
              Masuk ke sistem untuk mengakses fitur lengkap RPL
            </p>
          </div>
        </CardHeader>
        <CardBody className='mt-6 w-full'>
          <Form onSubmit={onSubmit} className='flex flex-col gap-4 justify-center items-center w-full'>
            <Input
              name='email'
              classNames={{
                inputWrapper: 'focus:border-red-500',
              }}
              isClearable
              radius='md'
              errorMessage="Please enter a valid email"
              size='sm'
              value={email}
              onValueChange={setEmail}
              className='w-full'
              placeholder='Inputkan email anda'
              isRequired
              label="Email"
              type='email'
            />
            <Input
              name='password'
              radius='md'
              size='sm'
              errorMessage={() => (
                <ul>
                  {errors.map((error, i) => (
                    <li key={i}>{error}</li>
                  ))}
                </ul>
              )}
              value={password}
              onValueChange={setPassword}
              isInvalid={errors.length > 0}
              className='w-full'
              endContent={
                <button type='button' className='cursor-pointer flex items-center justify-center my-auto' onClick={clickShowPassword}>
                  {passwordVisible ? <EyeClosedIcon className='text-default-400' size={20} /> : <EyeIcon className='text-default-400' size={20} />}
                </button>
              }
              placeholder='Inputkan password anda'
              isRequired
              label="Password"
              type={`${passwordVisible ? 'text' : 'password'}`}
            />
            <Button isLoading={loginMutation.isPending} className='w-full linear-purple text-white' type='submit'>Masuk</Button>
          </Form>
        </CardBody>
      </Card>
    </main>
  )
}

export default layout