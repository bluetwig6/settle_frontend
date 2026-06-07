'use client'

import { useActionState } from "react";
import { signup } from "../../actions/auth";
import { InputWithLabel } from "../inputWithLabel/inputWithLabel";
import { LargeButton } from "../largeButton/largeButton";
import styles from './signUpForm.module.css'

export function SignupForm() {
  const [state, action] = useActionState(signup, undefined) // need to read about this hook
  return (
    <form action={action} className={styles.wrapper}>
      <InputWithLabel name="username" label="USERNAME" placeholder="USERNAME" errors={state?.errors.username} type="text"/>
      <InputWithLabel name="email" label="EMAIL" placeholder="EMAIL" errors={state?.errors.email} type="text"/>
      <InputWithLabel name="password" label="PASSWORD" placeholder="PASSWORD" errors={state?.errors.password} type="password"/>      
      <LargeButton type="submit">SIGN UP</LargeButton>
    </form>
  )
}