'use client'

import { useActionState } from "react";
import { login } from "../../actions/auth";
import { InputWithLabel } from "../inputWithLabel/inputWithLabel";
import styles from './loginForm.module.css'
import { LargeButton } from "../largeButton/largeButton";

export function LoginForm() {
  const [state, action] = useActionState(login, undefined) // need to read about this hook
  return (
    <form action={action} className={styles.wrapper}>
      <InputWithLabel name="username" label="USERNAME" placeholder="USERNAME" errors={state?.errors.username} type="text"/>
      <InputWithLabel name="password" label="PASSWORD" placeholder="PASSWORD" errors={state?.errors.password} type="password"/>
      <LargeButton type="submit">LOGIN</LargeButton>
    </form>
  )
}