import React from 'react'
import styles from './contributionList.module.css'

type ItemListProps = {
  children: React.ReactNode
}

export const ContributionList = ({children}:ItemListProps) => {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>
        CONTRIBUTIONS
      </h2>
      {children}
    </section>
  )
}