import { PageTitle } from '@/app/components/pageTitle/pageTitle'
import { AddMember } from '@/app/components/addMember/addMember'
import { addMemberPropType } from '@/app/lib/definitions'
import { getGroup } from '@/app/actions/groups'
import styles from './page.module.css'
import { verifySession } from '@/app/lib/dal'
import { redirect } from 'next/navigation'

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
      <PageTitle>ADD MEMBER</PageTitle>
       <main className={styles.wrapper}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.subHeading}>
            {group?.name}
          </h2>
        </div>
        <div className={styles.infoWrapper}>
        </div>
        <section className={styles.listWrapper}>
        </section>
      </main>
      <AddMember group={group}></AddMember>
    </>
  )
}