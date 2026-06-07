'use client'

import React from 'react'
import styles from './splitList.module.css'

type SplitListProps = {
  stringSplit: string,
  children: React.ReactNode
}

export const SplitList = ({stringSplit, children}:SplitListProps) => {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>
        SPLIT:
        <button onClick={()=>{navigator.clipboard.writeText(stringSplit)}}>copy to clipboard</button>
      </h2>
      {children}
    </section>
  )
}