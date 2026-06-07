import { contributionCardPropType } from '@/app/lib/definitions'
import styles from './contributionCard.module.css'

export const ContributionCard = ({ contribution }: contributionCardPropType) => {
  return (
    <article className={styles.container}>
      <div className={styles.titleRow}>
        <div className={styles.userBlock}>
          <div className={styles.user}>
            {contribution.contributor.username}
          </div>
          <div className={styles.paid}>
            PAID
          </div>
        </div>
        <div className={styles.amount}>
          {contribution.amount}
        </div>
      </div>
    </article>
  )
}