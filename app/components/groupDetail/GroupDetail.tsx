import { getGroupDetails } from '@/app/actions/groups'
import styles from './GroupDetail.module.css'
import Link from 'next/link'

type GroupDetailProp = {
  id: number
}

export const GroupDetail = async ({ id }: GroupDetailProp) => {
  const response = await getGroupDetails(id)

  if (response.error || !response.detail) {
    return (
      <span>Error while fetching group details</span>
    )
  }


  return (
    <div>
      <div className={styles.headingWrapper}>
        <h2 className={styles.subHeading}>
          {response.detail.name}
        </h2>
        <Link href={`/group/settings/${id}`}>settings</Link>
      </div>
      <div className={styles.infoWrapper}>
        <span>{response.detail.member_count} MEMBER{response.detail.member_count !== 1 ? 'S' : ''}</span>
        <span>
          {response.detail.expense_count} EXPENSE{response.detail.expense_count !== 1 ? 'S' : ''}
        </span>
      </div>
    </div>
  )
}