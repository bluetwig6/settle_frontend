import { getDroupDues } from '@/app/actions/groups'
import styles from './GroupDues.module.css'
import Link from 'next/link'

type GroupDuesPropType = {
  id: number
}

export const GroupDues = async ({ id }: GroupDuesPropType) => {
  const response = await getDroupDues(id)

  if (response.error || !response.dues) {
    return (
      <span>Error while fetching group dues</span>
    )
  }

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.heading}>DUES:</h2>
      <div className={styles.dueColumn}>
        {response.dues.map(due =>
          <div key={`${due.sender_id}-${due.receiver_id}`} className={styles.dueWrapper}>
            <div className={styles.users}>
              {due.sender_username} owes {due.receiver_username}:
            </div>
            <div className={styles.amount}>
              {due.amount}
            </div>
          </div>)}
      </div>
    </section>
  )
}