'use client'

import { Modal } from "@/app/components/modals/GlobalModal/GlobalModal"
import { createContext, useContext, useState } from "react"

type props = {
  children: React.ReactNode
}

type deleteItemModalDataType = {
    isOpen: true,
    type: "itemDelete",
    itemId: number,
    itemTitle: string
  }

type modalDataTypes = {
  isOpen: false
  type: null
} | deleteItemModalDataType 

type modalDispatchContextType = {
  // openModal: (props: modalDataTypes) => void,
  openItemDeleteModal: (props: deleteItemModalDataType) => void,
  closeModal: () => void
}

export const ModalOpenContext = createContext<modalDataTypes | null>(null)
export const ModalDispatchContext = createContext<modalDispatchContextType | null>(null)

export const ModalProvider = ({ children }: props) => {
  const [modalData, setModalData] = useState<modalDataTypes>({ isOpen: false, type: null })

  const openModal = (props: modalDataTypes) => {
    setModalData(props)
  }

  const openItemDeleteModal = (props: deleteItemModalDataType) => {
    setModalData(props)
  }

  const closeModal = () => {
    setModalData({ isOpen: false, type: null })
  }

  return (
    <ModalOpenContext.Provider value={modalData}>
      <ModalDispatchContext.Provider value={{ openItemDeleteModal, closeModal }}>
        {children}
        <Modal/>
      </ModalDispatchContext.Provider>
    </ModalOpenContext.Provider>
  )
}

// exposes the open and close modal functions
export const useModal = () => {
  const context = useContext(ModalDispatchContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context
}

