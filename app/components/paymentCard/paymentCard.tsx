import Link from 'next/link';
import { verifySession } from '@/app/lib/dal';
import styles from './paymentCard.module.css'

type PaymentCardProps = {
  payment: {
    amount: number,
    payer: {
      id: number,
      username: string
    },
    payee: {
      id: number,
      username: string
    }
  }
}

export const PaymentCard = async ({ payment }: PaymentCardProps) => {
  const { username,id } = await verifySession()
  return (
    <article className={styles.container}>
      {payment.payer.username} PAID {payment.payee.username} {payment.amount}
    </article>
  )
}