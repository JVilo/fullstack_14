"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  const styleClass =
    type === "success"
      ? "bg-green-100 border border-green-500 text-green-900"
      : "bg-red-100 border border-red-500 text-red-900"

  return (
    <div
      data-testid="notification"
      className={`max-w-2xl mx-auto mt-4 px-4 py-2.5 rounded ${styleClass}`}
    >
      {message}
    </div>
  )
}