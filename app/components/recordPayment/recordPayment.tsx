'use client'

import { useActionState } from 'react'
import { groupPropType, RecordPaymentPropType } from '@/app/lib/definitions'
import styles from './recordPayment.module.css'
import { InputWithLabel } from '../inputWithLabel/inputWithLabel'
import { LargeButton } from '../largeButton/largeButton'
import { addExpense } from '@/app/actions/expense'
import { recordPayment } from '@/app/actions/payment'

export const RecordPaymentForm = ({
  group,
  currentUserId
}: RecordPaymentPropType) => {

  const [state, action, isPending] = useActionState(recordPayment, undefined)

  return (
    <>
      <form action={action} className={styles.formWrapper}>
        <InputWithLabel name='amount' label='AMOUNT' placeholder='Amount' type='number' errors={state?.errors.amount}></InputWithLabel>
        <div className={styles.memberSelectWrapper}>
          <label className={styles.heading}>
            SELECT PAYEE
          </label>
          <input name='payerId' type="hidden" value={currentUserId}></input>
          <input name='groupId' type="hidden" value={group.id}></input>
          <div className={styles.userSelectionWrapper}>
            {group.users.filter(user => user.id !== currentUserId).map(user =>
              <div
                key={user.id}
                className={styles.userInputWrapper}
              >
                <input
                  type="radio"
                  id={`user-${user.id}`}
                  name="payeeId"
                  value={user.id}
                  className={styles.checkbox}
                />
                {user.username}
              </div>
            )}
            {state?.errors.payeeId}
          </div>
        </div>
        <LargeButton type='submit'>RECORD PAYMENT</LargeButton>
      </form>
    </>


  )
}