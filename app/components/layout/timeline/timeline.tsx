import React from 'react'
import styles from './timeline.module.css'

type TimelinePros = {
  children: React.ReactNode
} 

export const Timeline = ({children}:TimelinePros) => {
  return(
    <section className={styles.wrapper}>
      <h2 className={styles.heading}>TIMELINE:</h2>
      {children}
    </section>
  )
}