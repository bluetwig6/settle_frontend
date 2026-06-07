'use server'

import { cookies } from "next/headers"
import { AddContributionFormSchema, AddContributionFormState } from "../lib/definitions"
import { redirect } from "next/navigation"

export async function addContribution(state: AddContributionFormState, formData: FormData) {

  console.log(formData)
  // Validate form fields
  const validatedFields = AddContributionFormSchema.safeParse({
    amount: formData.get('amount'),
    contributorId: formData.get('contributorId'),
    expenseId: formData.get('expenseId')
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    console.log(validatedFields.error.flatten().fieldErrors)
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  } else {
    console.log(validatedFields)
  }


  const { amount, contributorId, expenseId } = validatedFields.data

  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");



  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/contribution`, {
    method: 'POST',
    ...options,
    body: JSON.stringify({
      amount: amount,
      contributor_id: contributorId,
      expense_id:expenseId
    })
  })

  const response = await data.json()
  if(data.status !== 200) {
    redirect('..')
  }
}