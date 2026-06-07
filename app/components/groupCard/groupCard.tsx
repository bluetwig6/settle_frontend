import Link from 'next/link'
import styles from './groupCard.module.css'

type GroupCardType ={
  id: number,
  memberCount: number,
  name: string
}

export const GroupCard = ({memberCount,name,id}: GroupCardType) => {
  return(
    <Link href={`/group/${id}`} className={styles.linkWrapper}>
    <article className={styles.card}>
      <div className={styles.titleRow}>
        <h3 className={styles.title}>{name}</h3>
        <div className={styles.groupInfoWrapper}>
          <span> {memberCount} MEMBER{memberCount !== 1 ? 'S':''}</span>
          <span> 10 EXPENSES</span>
        </div>
      </div>
    </article>
    </Link>
  )
}