import { Suspense } from "react";
import { PageTitle } from "./components/pageTitle/pageTitle";
import styles from './home.module.css'
import { GroupList } from "./components/groupList/groupList";
import Link from 'next/link'
import { verifySession } from "./lib/dal";
import { redirect } from "next/navigation";
 
export default async function Home() {
  const {username} = await verifySession()
  if(!username) { redirect('/login')}
  return (
    <>
    <PageTitle>Hi, HARDCODED USER</PageTitle>
      <main className={styles.wrapper}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.subHeading}>
            YOUR GROUPS
          </h2>
        <Link href="/create-group">create group</Link>
        </div>
        <section className={styles.listWrapper}>
        <Suspense fallback={<>Loading (shown via Suspense).....</>}>
          <GroupList/>
        </Suspense>
        </section>
      </main>
    </>
  );
}
