'use client'

import { useActionState } from 'react'
import { addItemUserType, groupPropType } from '@/app/lib/definitions'
import styles from './addContributionForm.module.css'
import { InputWithLabel } from '../inputWithLabel/inputWithLabel'
import { LargeButton } from '../largeButton/largeButton'
import { addContribution } from '@/app/actions/contribution'
import { addItem } from '@/app/actions/item'

export const AddContributionForm = ({
  expenseId,
  users
}: { expenseId: string, users: addItemUserType[] }) => {

  const [state, action, isPending] = useActionState(addContribution, undefined)
  return (
    <>
      <form action={action} className={styles.formWrapper}>
        <InputWithLabel name='amount' label='AMOUNT' placeholder='AMOUNT' type='number' errors={state?.errors.amount}></InputWithLabel>
        <input name='expenseId' type="hidden" value={expenseId}></input>
        <div className={styles.memberSelectWrapper}>
          <label className={styles.heading}>
            SELECT CONTRIBUTOR
          </label>
          <div className={styles.userSelectionWrapper}>
            {users.map(user =>
              <div
                key={user.id}
                className={styles.userInputWrapper}
              >
                <input
                  type="radio"
                  id={`user-${user.id}`}
                  name="contributorId"
                  value={user.id}
                  className={styles.checkbox}
                />
                {user.username}
              </div>
            )}
            {state?.errors.contributorId}
          </div>
        </div>

        <LargeButton type='submit'>ADD CONTRIBUTION</LargeButton>
      </form>
    </>


  )
}