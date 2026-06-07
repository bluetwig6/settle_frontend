import { PageTitle } from '@/app/components/pageTitle/pageTitle'
import { addMemberPropType } from '@/app/lib/definitions'
import { getGroup } from '@/app/actions/groups'
import styles from './page.module.css'
import { verifySession } from '@/app/lib/dal'
import { redirect } from 'next/navigation'
import { RecordPaymentForm } from '@/app/components/recordPayment/recordPayment'

export default async function RecordPaymentPage({
  params 
}:addMemberPropType) {

  const {username,id} = await verifySession()
  if(!username) { redirect('/login')}

  const { slug } = await params
  const { group } = await getGroup(Number(slug))
  if(!group) throw Error
  return(
    <>
      <PageTitle>BACK TO GROUP</PageTitle>
      <main className={styles.wrapper}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.subHeading}>
            RECORD PAYMENT
          </h2>
        </div>
        <RecordPaymentForm group={group} currentUserId={id}></RecordPaymentForm>
      </main>
    </>
  )
}