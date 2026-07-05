'use server'

import { cookies } from "next/headers"
import { ItemAddFormSchema, ItemAddFormState } from "../lib/definitions"
import { redirect } from "next/navigation"

export async function addItem(state: ItemAddFormState, formData: FormData) {

  // Validate form fields
  const validatedFields = ItemAddFormSchema.safeParse({
    title: formData.get('title'),
    amount: formData.get('amount'),
    userIds: formData.getAll('userIds'),
    expenseId: formData.get('expenseId')
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  } else {
    console.log(validatedFields)
  }


  const { title,amount, userIds, expenseId } = validatedFields.data

  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");



  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/item`, {
    method: 'POST',
    ...options,
    body: JSON.stringify({
      title: title,
      amount: amount,
      users: userIds,
      expense_id:expenseId
    })
  })

  const response = await data.json()
  // if(data.status !== 200) {
  //   redirect('..')
  // }
}

export async function deleteItem(state: {status: string, message: string}, id: number) {

  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/item/${id}`, {
    method: 'DELETE',
    ...options
  })

  console.log(data)

  if(data.status === 204) {
    return {
      status: "success",
      message: "Item deleted successfully"
    }
  } else {
    return {
      status: "failure",
      message: "Unable to delete item"
    }
  }
}