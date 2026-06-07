import { SignupForm } from '@/app/components/signUpForm/signup-form';
import styles from './signup.module.css'
import { PageTitle } from '@/app/components/pageTitle/pageTitle';
import { verifySession } from '@/app/lib/dal';
import { redirect } from 'next/navigation';

export default async function Home() {
      const {username} = await verifySession()
      if(username) { redirect('/')}
  return (
    <>
      <PageTitle>SIGN UP</PageTitle>
      <section className={styles.formSection}>
        <div className={styles.formWrapper}>
          <SignupForm />
        </div>
      </section>
    </>
  );
}
