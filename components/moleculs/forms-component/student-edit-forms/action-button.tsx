import { Button } from '@heroui/button'

interface ActionButtonsProps {
    onBack: () => void
    isLoading?: boolean
}

const ActionButtons = ({
    onBack,
    isLoading
}: ActionButtonsProps) => {
    return (
        <div className="w-full flex justify-end gap-3 pt-4">
            <Button color='danger' onPress={onBack}>
                Batal
            </Button>
            <Button
                isLoading={isLoading}
                type="submit"
                className="bg-[var(--blue)] text-white"
            >
                Simpan Perubahan
            </Button>
        </div>
    )
}

export default ActionButtons