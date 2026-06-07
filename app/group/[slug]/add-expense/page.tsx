import { PageTitle } from '@/app/components/pageTitle/pageTitle'
import { addMemberPropType } from '@/app/lib/definitions'
import { getGroup } from '@/app/actions/groups'
import styles from './page.module.css'
import { verifySession } from '@/app/lib/dal'
import { redirect } from 'next/navigation'
import { AddExpense } from '@/app/components/addExpense/addExpense'

export default async function AddMemberPage({
  params 
}:addMemberPropType) {

  const {username} = await verifySession()
  if(!username) { redirect('/login')}

  const { slug } = await params
  const { group } = await getGroup(Number(slug))
  if(!group) throw Error
  return(
    <>
      <PageTitle>{group.name}</PageTitle>
       <main className={styles.wrapper}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.subHeading}>
            ADD EXPENSE
          </h2>
        </div>
        <div className={styles.infoWrapper}>
        </div>
        <section className={styles.listWrapper}>
        </section>
      </main>
      <AddExpense group={group}></AddExpense>
    </>
  )
}