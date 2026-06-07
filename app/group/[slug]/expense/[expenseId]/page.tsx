import { PageTitle } from "@/app/components/pageTitle/pageTitle";
import styles from './expense.module.css'
import { verifySession } from "@/app/lib/dal";
import { redirect } from "next/navigation";
import { getExpense } from "@/app/actions/expense";
import Link from "next/link";
import { LargeButton } from "@/app/components/largeButton/largeButton";
import { ItemCard } from "@/app/components/itemCard/itemCard";
import { ItemList } from "@/app/components/layout/itemList/itemList";
import { ContributionList } from "@/app/components/layout/contributionList/contributionList";
import { ContributionCard } from "@/app/components/contributionCard/contributionCard";
import { SplitList } from "@/app/components/layout/splitList/splitList";
import { ExpenseSplitCard } from "@/app/components/expenseSplitCard/ExpenseSplitCard";

export default async function ExpensePage({ params }: {
  params: Promise<{
    expenseId: string
  }>
}) {

  const { username } = await verifySession()
  if (!username) { redirect('/login') }

  const { expenseId } = await params
  const response = await getExpense(Number(expenseId))

  if (!response.expense) {
    throw Error
  }

  const itemCount = response.expense.items.length
  const contributionCount = response.expense.contributions.length

  const stringSplit = response.expense?.split.splits?.reduce((acc,curr) => {
      return acc+`${curr.sender_username} -> ${curr.receiver_username} : ${curr.amount}\n`
    }, "")


  return (
    <>
      <PageTitle>BACK TO GROUP</PageTitle>
      <main className={styles.wrapper}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.subHeading}>
            {response.expense.title}
          </h2>
        </div>
        <div className={styles.infoWrapper}>
          <span>{itemCount} ITEM{itemCount !== 1 ? 'S' : ''}</span>
          <span>{contributionCount} CONTRIBUTION{contributionCount !== 1 ? 'S' : ''}</span>
        </div>
        <div className={styles.contentWrapper}>
          <SplitList stringSplit={stringSplit}>
            { 
              response.expense.split.error ?
              response.expense.split.error :
              response.expense.split.splits.map(split => <ExpenseSplitCard key={split.receiver_id+split.sender_id} split={split}/>) 
            }
          </SplitList>
          <ContributionList>
            {response.expense.contributions.map((contribution) => <ContributionCard key={contribution.id} contribution={contribution}></ContributionCard>)}
          </ContributionList>
          <ItemList>
            {response.expense.items.map((item) => <ItemCard key={item.id} item={item}></ItemCard>)}
          </ItemList>
        </div>
        <Link href={`./${expenseId}/add-item`}>
          <LargeButton type="button">Add Item</LargeButton>
        </Link>
        <Link href={`./${expenseId}/add-contribution`}>
          <LargeButton type="button">Add Contribution</LargeButton>
        </Link>
      </main>
    </>

  )
}