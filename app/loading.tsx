import { Progress } from '@heroui/progress'
import React from 'react'

const loading = () => {
  return (
    <Progress aria-label="Loading..." className="max-w-md" value={60} />
  )
}

export default loading