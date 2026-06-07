import { PageTitle } from "@/app/components/pageTitle/pageTitle";
import styles from "./addItem.module.css"
import { verifySession } from "@/app/lib/dal";
import { redirect } from "next/navigation";
import { getExpense } from "@/app/actions/expense";
import Link from "next/link";
import { LargeButton } from "@/app/components/largeButton/largeButton";
import { AddItemForm } from "@/app/components/addItem/addItem";
import { getGroup } from "@/app/actions/groups";

export default async function AddItem({params}: {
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
            ADD ITEM
          </h2>
        </div>
        <AddItemForm expenseId={expenseId} users={response.group.users}></AddItemForm>
      </main>
    </>

  )
}