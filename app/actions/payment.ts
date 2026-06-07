'use server'

import { cookies } from "next/headers"
import { RecordPaymentFormSchema, RecordPaymentFormState } from "../lib/definitions"
import { redirect } from "next/navigation"

export async function recordPayment(state: RecordPaymentFormState, formData: FormData) {

  console.log(formData)
  // Validate form fields
  const validatedFields = RecordPaymentFormSchema.safeParse({
    amount: formData.get('amount'),
    groupId: formData.get('groupId'),
    payerId: formData.get('payerId'),
    payeeId: formData.get('payeeId'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
  console.log(validatedFields.error.flatten())
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  } else {
    console.log(validatedFields)
  }


  const { amount, groupId, payeeId, payerId } = validatedFields.data
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  console.log({ amount, groupId, payeeId, payerId })

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/payment/`, {
    method: 'POST',
    ...options,
    body: JSON.stringify({
      "amount": amount,
      "payer_id": payerId,
      "payee_id": payeeId,
      "group_id": groupId
    })
  })

  const response = await data.json()
  console.log(response)
  redirect(`/group/${response.group_id}`)
}