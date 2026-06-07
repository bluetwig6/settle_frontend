import React from 'react'
import styles from './itemList.module.css'

type ItemListProps = {
  children: React.ReactNode
}

export const ItemList = ({children}:ItemListProps) => {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>
        ITEMS
      </h2>
      {children}
    </section>
  )
}