'use client'

import styles from './itemList.module.css'
import { itemType } from '@/app/lib/definitions'
import { ItemCard } from '../../itemCard/itemCard'
import { useModal } from '@/app/providers/modalProvider'

type ItemListProps = {
  items: itemType[]
}

export const ItemList = ({ items }: ItemListProps) => {
  const { openItemDeleteModal } = useModal()

  const handleDelete = (id:number, title:string) => {
    openItemDeleteModal({ type: 'itemDelete', itemId: id, itemTitle: title, isOpen: true })
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>
        ITEMS
      </h2>
      {items.map((item) => <ItemCard key={item.id} item={item} handleDelete={handleDelete}></ItemCard>)}
    </section >
  )
}