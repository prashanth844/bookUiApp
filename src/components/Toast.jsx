import { useEffect, useState } from 'react'

export default function Toast({ toast, onClose }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!toast) return

    setVisible(true)
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onClose?.(), 300) 
    }, 3000)

    return () => clearTimeout(timer)
  }, [toast, onClose])

  if (!toast) return null

  const bgColor =
    toast.type === 'success'
      ? 'bg-green-500'
      : toast.type === 'warning'
      ? 'bg-yellow-500'
      : 'bg-red-500'

  return (
    <div
      className={`fixed bottom-4 right-4 p-4 rounded shadow-lg text-white transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${bgColor}`}
    >
      {toast.message}
    </div>
  )
}
