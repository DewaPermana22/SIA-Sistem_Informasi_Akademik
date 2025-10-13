import { Input } from '@heroui/react'
import { EyeClosedIcon, EyeIcon } from 'lucide-react'

interface PasswordInputProps {
  value: string
  onValueChange: (value: string) => void
  isVisible: boolean
  onToggleVisibility: () => void
  validation: {
    isValid: boolean
    errors: string[]
  }
}

const PasswordInput = ({
  value,
  onValueChange,
  isVisible,
  onToggleVisibility,
  validation
}: PasswordInputProps) => {
  const renderPasswordErrors = () => (
    <ul className="list-disc list-inside">
      {validation.errors.map((error, index) => (
        <li key={index} className="text-xs">
          {error}
        </li>
      ))}
    </ul>
  )

  return (
    <Input
      name="password"
      label="Password"
      type={isVisible ? 'text' : 'password'}
      placeholder="Inputkan password anda"
      value={value}
      isInvalid={!validation.isValid && value.length > 0}
      errorMessage={renderPasswordErrors()}
      onValueChange={onValueChange}
      radius="md"
      size="sm"
      className="w-full"
      isRequired
      endContent={
        <button
          type="button"
          className="cursor-pointer flex items-center justify-center my-auto"
          onClick={onToggleVisibility}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
        >
          {isVisible ? (
            <EyeClosedIcon className="text-default-400" size={20} />
          ) : (
            <EyeIcon className="text-default-400" size={20} />
          )}
        </button>
      }
    />
  )
}

export default PasswordInput