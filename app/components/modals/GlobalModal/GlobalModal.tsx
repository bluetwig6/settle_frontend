'use client'

import { ModalDispatchContext, ModalOpenContext } from "@/app/providers/modalProvider"
import { useContext, useRef } from "react"
import styles from './GlobalModal.module.css'
import { DeleteItem } from "../../deleteItem/deleteItem"

const ElementMap = {
  "itemDelete": DeleteItem
}

export const Modal = () => {
  const context = useContext(ModalOpenContext)
  const dispatchContext = useContext(ModalDispatchContext)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)

  const handleCloseModal = () => {
    dialogRef.current?.classList.remove(styles['wrapper-in'])
    backdropRef.current?.classList.remove(styles['backdrop-in'])
    
    dialogRef.current?.classList.add(styles['wrapper-out'])
    backdropRef.current?.classList.add(styles['backdrop-out'])

    setTimeout(() => {
      dispatchContext?.closeModal()
    }, 300)
  }

  const ComponentToBeRendered = ElementMap[context?.type as keyof typeof ElementMap] //  limits the accepted keys to only the defined properties in ElementMap

  return (
    <>
      {(context && context.isOpen)
        ?
        <div className={`${styles.backdrop} ${styles['backdrop-in']}`} onClick={handleCloseModal} ref={backdropRef}>
          <dialog className={`${styles.wrapper} ${styles['wrapper-in']}`} open={true} ref={dialogRef} onClick={(e) => {
          e.stopPropagation(); // Stops the click from hitting the wrapper
          console.log("Dialogue clicked");
        }}> 
            <ComponentToBeRendered id={context.itemId} title={context.itemTitle} handleCloseModal={handleCloseModal}/>
          </dialog>
        </div>
        :
        <></>
      }
    </>
  )
}