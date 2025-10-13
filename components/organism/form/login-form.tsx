import PasswordInput from '@/components/moleculs/forms-component/login-form/password-input'
import { useLoginForm } from '@/hooks/auth/useLoginFormData'
import { Button, Form, Input } from '@heroui/react'


const LoginForm = () => {
    const {
        formData,
        handleInputChange,
        isPasswordVisible,
        togglePasswordVisibility,
        passwordValidation,
        isInvalidEmail,
        handleSubmit,
        isLoading
    } = useLoginForm()

    return (
        <Form onSubmit={handleSubmit} className="flex flex-col gap-4 justify-center items-center w-full">
            <Input
                name="email"
                label="Email"
                type="email"
                placeholder="Inputkan email anda"
                value={formData.email}
                isInvalid={isInvalidEmail}
                errorMessage="Please enter a valid email"
                onValueChange={(value) => handleInputChange('email', value)}
                isClearable
                radius="md"
                size="sm"
                className="w-full"
                isRequired
                classNames={{
                    inputWrapper: 'focus:border-red-500',
                }}
            />

            <PasswordInput
                value={formData.password}
                onValueChange={(value) => handleInputChange('password', value)}
                isVisible={isPasswordVisible}
                onToggleVisibility={togglePasswordVisibility}
                validation={passwordValidation}
            />

            <Button
                type="submit"
                className="w-full linear-purple text-white"
                isLoading={isLoading}
                disabled={!passwordValidation.isValid || isInvalidEmail}
            >
                Masuk
            </Button>
        </Form>
    )
}

export default LoginForm