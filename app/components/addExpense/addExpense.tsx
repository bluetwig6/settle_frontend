'use client'

import { useActionState } from 'react'
import { groupPropType } from '@/app/lib/definitions'
import styles from './addExpense.module.css'
import { InputWithLabel } from '../inputWithLabel/inputWithLabel'
import { LargeButton } from '../largeButton/largeButton'
import { addExpense } from '@/app/actions/expense'

export const AddExpense = ({
  group
}: groupPropType) => {

  const[state,action,isPending] = useActionState(addExpense,undefined)

  return (
    <>
      <form action={action}>
        <InputWithLabel name='title' label='EXPENSE TITLE' placeholder='EXPENSE TITLE' type='text' errors={state?.errors.title}></InputWithLabel>
        <input name='groupId' type="hidden" value={group.id}></input>
        <LargeButton type='submit'>CREATE EXPENSE</LargeButton>
      </form>
    </>


  )
}