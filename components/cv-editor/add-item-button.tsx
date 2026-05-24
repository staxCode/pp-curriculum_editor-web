"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AddItemButtonProps {
  onClick: () => void
}

export function AddItemButton({ onClick }: AddItemButtonProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-slate-50 w-full bg-transparent"
    >
      <Plus size={16} className="mr-2" />
      Agregar elemento
    </Button>
  )
}
