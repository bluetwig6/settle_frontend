import styles from './ExpenseSplitCard.module.css'


type ExpenseSplitCardPropTypes = {
  split: {
    sender_id: number,
    sender_username: string,
    receiver_id: number,
    receiver_username: string,
    amount: number
  }
}

export const ExpenseSplitCard = ({ split }: ExpenseSplitCardPropTypes) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.userSection}>
        <span>
          {split.sender_username}
        </span>
        <span>
          OWES
        </span>
        {split.receiver_username}
      </div>
      {split.amount}
    </div>
  )
}


