import Link from 'next/link';
import styles from './expenseCard.module.css'
import { verifySession } from '@/app/lib/dal';

type ExpenseCardProps = {
  expense: {
    group_id: number;
    title: string;
    id: number;
    contributions: {
      id:number,
      contributor: {
        id: number,
        username: string
      },
      amount: number
    }[]
    // split: {
    //   splits?: {
    //     sender_id: number,
    //     sender_username: string,
    //     receiver_id: number,
    //     receiver_username: string,
    //     amount: number,
    //   }[],
    //   error?: string
    // }
  }
}

export const ExpenseCard = async ({ expense }: ExpenseCardProps) => {
  const { username,id } = await verifySession()
  // const currentUserSplits = expense.split.splits?.filter(split => (split.receiver_id ==id) || (split.receiver_id==id)) || []
  return (
    <Link href={`${expense.group_id}/expense/${expense.id}`} className={styles.linkWrapper}>
      <article className={styles.container}>
        <div className={styles.headingRow}>
          <h3 className={styles.heading}>{expense.title}</h3>
          <span className={styles.totalAmount}>{}</span>
        </div>
        <div className={styles.splitWrapper}>
          <div className={styles.colWrapper}>
            {expense.contributions.map((contribution => <div key={contribution.id}>{contribution.contributor.username} paid {contribution.amount}</div>))}
          </div>
          <div className={styles.involvementWrapper}>
            {/* <div>{currentUserSplits.length === 0 ? `YOU'RE NOT INVOLVED`: "" }</div> */}
          </div>
        </div>
      </article>
    </Link>
  )
}