'use server'

import { cookies } from "next/headers"
import { ExpenseCreateFormSchema, ExpenseCreateFormState, expenseWithItemsAndSplitType } from "../lib/definitions"
import { redirect, RedirectType } from "next/navigation"

export async function addExpense(state: ExpenseCreateFormState, formData: FormData) {

  // Validate form fields
  const validatedFields = ExpenseCreateFormSchema.safeParse({
    title: formData.get('title'),
    groupId: formData.get('groupId')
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


  const { title,groupId } = validatedFields.data
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");



  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups/${groupId}/expense`, {
    method: 'POST',
    ...options,
    body: JSON.stringify({
      title: title
    })
  })

  const response = await data.json()
  console.log(response)
  redirect(`/group/${response.group_id}`)
}

export async function getExpense(id: number): Promise<expenseWithItemsAndSplitType> {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/expense/${id}`, {
    method: 'GET',
    ...options
  })
  // try {
    const response = await data.json()
    if (data.status === 401) {
      redirect('/', RedirectType.replace)
      return ({ error: { detail: response.detail } })
      
    } else {
      return { expense: response }
    }
  // } catch (e) {
  //   console.log(e)
  // }
}
