import { getGroup } from "@/app/actions/groups"
import { PageTitle } from "@/app/components/pageTitle/pageTitle"
import styles from './groupSettings.module.css'
import Link from "next/link"
import { UserList } from "@/app/components/userList/userList"
import { verifySession } from "@/app/lib/dal"
import { redirect } from "next/navigation"

export default async function GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {

  const {username} = await verifySession()
  if(!username) { redirect('/login')}

  const { slug: groupId } = await params
  const response = await getGroup(Number(groupId))


  if (!response || !response.group) {
    return (<>no group info found</>)
  }

  if (response.error) {
    return (<>{response.error}</>)
  }

  const memberCount = response.group.users.length

  return (<>
    <PageTitle>GROUP INFO</PageTitle>
    <main className={styles.wrapper}>
      <div className={styles.headingWrapper}>
        <h2 className={styles.subHeading}>
          {response.group.name}
        </h2>
      </div>
      <div className={styles.infoWrapper}>
        <span>{memberCount} MEMBER{memberCount !== 1 ? 'S' : ''}</span>
        <span>
          0 EXPENSES
        </span>
      </div>
      <section className={styles.listWrapper}>
        <div className={styles.memeberListHeadingWrapper}>
          <h4>MEMBERS:</h4>
          <Link href={`/group/${groupId}/add-member/`}>add member</Link>
        </div>
        <UserList groupId={Number(groupId)} userList={response.group.users}></UserList>
      </section>
    </main>
  </>)
}