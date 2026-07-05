import { itemCardPropType } from '@/app/lib/definitions'
import styles from './itemCard.module.css'

export const ItemCard = ({ item, handleDelete }: itemCardPropType) => {
  return (
    <article className={styles.container}>
      <div className={styles.titleRow}>
        <div className={styles.title}>
          {item.title}
        </div>
        <button onClick={() => {handleDelete(item.id,item.title)}}>DELETE</button>
        <div className={styles.amount}>
          {item.amount}
        </div>
      </div>
      <div className={styles.memberSectionWrapper}>
        <div className={styles.heading}>
          MEMBERS:
        </div>
        <div className={styles.memberList}>
          {item.users.map((user) => <span key={user.id} className={styles.username}>{user.username}</span>)}
        </div>
      </div>
    </article>
  )
}