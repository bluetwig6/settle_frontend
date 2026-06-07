import { getGroup } from "@/app/actions/groups"
import { PageTitle } from "@/app/components/pageTitle/pageTitle"
import styles from './groupInfo.module.css'
import Link from "next/link"
import { verifySession } from "@/app/lib/dal"
import { redirect } from "next/navigation"
import { LargeButton } from "@/app/components/largeButton/largeButton"
import { Timeline } from "@/app/components/layout/timeline/timeline"
import { ExpenseCard } from "@/app/components/expenseCard/expenseCard"
import { PaymentCard } from "@/app/components/paymentCard/paymentCard"
import { GroupDetail } from "@/app/components/groupDetail/GroupDetail"
import { GroupDues } from "@/app/components/groupDues/GroupDues"

export default async function GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {

  const { username } = await verifySession()
  if (!username) { redirect('/login') }

  const { slug: groupId } = await params
  const response = await getGroup(Number(groupId))


  if (!response || !response.group) {
    return (<>no group info found</>)
  }

  if (response.error) {
    return (<>{response.error}</>)
  }

  const timelineItems = [...response.group.payments, ...response.group.expenses].sort((a,b) => (new Date(b.created_at).valueOf() - new Date(a.created_at).valueOf()) )
  return (<>
    <PageTitle>GROUP INFO</PageTitle>
    <main className={styles.wrapper}>
      <GroupDetail id={Number(groupId)}/>
      <GroupDues id={Number(groupId)}/>
      <Timeline>
        {timelineItems.map((item) => 'payer' in item ? <PaymentCard key={item.id} payment={item} />:  <ExpenseCard key={item.id} expense={item} /> )}
      </Timeline>
      <Link href={`/group/${groupId}/add-expense`}>
        <LargeButton type="button">ADD EXPENSE</LargeButton>
      </Link>
      <Link href={`/group/${groupId}/record-payment`}>
        <LargeButton type="button">RECORD PAYMENT</LargeButton>
      </Link>
    </main>
  </>)
}