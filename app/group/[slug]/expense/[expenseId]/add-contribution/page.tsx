import { PageTitle } from "@/app/components/pageTitle/pageTitle";
import styles from "./addContribution.module.css"
import { verifySession } from "@/app/lib/dal";
import { redirect } from "next/navigation";
import { getGroup } from "@/app/actions/groups";
import { AddContributionForm } from "@/app/components/addContributionForm/addContributionForm";

export default async function AddContribution({params}: {
  params: Promise<{ slug: string, expenseId: string }>
}) {

  const {username} = await verifySession()
  if(!username) { redirect('/login')}
  
  const { slug: groupId, expenseId } = await params
  const response = await getGroup(Number(groupId))

  if(!response.group) {
    throw Error
  }

  return (
    <>
    <PageTitle>BACK TO GROUP</PageTitle>
      <main className={styles.wrapper}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.subHeading}>
            ADD CONTRIBUTION
          </h2>
        </div>
        <AddContributionForm expenseId={expenseId} users={response.group.users}></AddContributionForm>
      </main>
    </>

  )
}