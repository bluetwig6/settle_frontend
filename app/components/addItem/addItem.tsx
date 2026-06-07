'use client'

import { useActionState } from 'react'
import { addItemUserType, groupPropType } from '@/app/lib/definitions'
import styles from './addItem.module.css'
import { InputWithLabel } from '../inputWithLabel/inputWithLabel'
import { LargeButton } from '../largeButton/largeButton'
import { addExpense } from '@/app/actions/expense'
import { addItem } from '@/app/actions/item'

export const AddItemForm = ({
  expenseId,
  users
}: { expenseId: string, users: addItemUserType[] }) => {

  const [state, action, isPending] = useActionState(addItem, undefined)
  return (
    <>
      <form action={action} className={styles.formWrapper}>
        <InputWithLabel name='title' label='ITEM TITLE' placeholder='ITEM TITLE' type='text' errors={state?.errors.title}></InputWithLabel>
        <InputWithLabel name='amount' label='AMOUNT' placeholder='AMOUNT' type='number' errors={state?.errors.amount}></InputWithLabel>
        <input name='expenseId' type="hidden" value={expenseId}></input>
        
        <div className={styles.memberSelectWrapper}>
          <label className={styles.heading}>
            SELECT INVOLVED MEMBERS
          </label>
          <div className={styles.userSelectionWrapper}>
            {users.map(user =>
              <div
                key={user.id}
                className={styles.userInputWrapper}
              >
                <input
                  type="checkbox"
                  id={`user-${user.id}`}
                  name="userIds"
                  value={user.id}
                  className={styles.checkbox}
                />
                {user.username}
              </div>
            )}
            {state?.errors.userIds}
          </div>
        </div>

        <LargeButton type='submit'>ADD ITEM</LargeButton>
      </form>
    </>


  )
}