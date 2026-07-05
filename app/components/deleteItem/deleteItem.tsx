'use client'

import { startTransition, useActionState, useEffect } from "react"
import { deleteItem } from "@/app/actions/item"
import { useRouter } from "next/navigation"

type deleteItemProps = {
  title: string,
  id: number,
  handleCloseModal?: () => null | void
}

export const DeleteItem = ({ id, title, handleCloseModal }: deleteItemProps) => {
  const [state, action, isPending] = useActionState(deleteItem, {status:"",message:""})
  const router = useRouter()

  const handleClick = (id: number) => {
    // Wrap the call to instruct React to track its pending state
    startTransition(async () => {
      const result = action(id)
      console.log(result)
    });
  };

  useEffect(() => {
    if(state.status === 'success') {
      //closemodal
      handleCloseModal?.()
      // refresh page
      router.refresh()

    }
  },[state, handleCloseModal, router])

  if(state.status==='failure') {
    return(
      <div>
        {state.message}
      </div>
    )
  }
  return (
    <div>
      DELETE {title} ITEM?
      <button type="button" onClick={() => handleClick(id)}>Delete</button>
    </div>
  )
}