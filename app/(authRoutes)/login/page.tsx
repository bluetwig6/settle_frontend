import styles from './login.module.css'
import { LoginForm } from "../../components/loginForm/login-form";
import { PageTitle } from '@/app/components/pageTitle/pageTitle';
import { verifySession } from '@/app/lib/dal';
import { redirect } from 'next/navigation';

export default async function LoginPage() {
    const {username} = await verifySession()
    if(username) { redirect('/')}
  return (
    <>
      <PageTitle>LOGIN</PageTitle>
      <section className={styles.formSection}>
        <div className={styles.formWrapper}>
          <LoginForm />
        </div>
      </section>
    </>
  );
}
