'use server'
import { LoginFormSchema, LoginFormState, SignupFormSchema, SignUpFormState } from '@/app/lib/definitions'
import { redirect } from 'next/navigation';
import { cookies } from "next/headers";

export async function signup(state: SignUpFormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    username: formData.get('username'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // 2. Prepare data for insertion into database
  const { username, email, password } = validatedFields.data

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/users/sign-up`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username,
      email,
      password: password
    }),
  })

  const response = await data.json()
  console.log(data)
  if (response.username && response.email) {
    redirect('/')
  } else if (data.status === 409) {
      return ({
        errors: {
          username: [...(response.detail.includes('(username)') ? ["USERNAME ALREADY IN USE"] : [])],
          password: [],
          email: [...(response.detail.includes('(email)') ? ["EMAIL ALREADY IN USE"]: [])]
        }
      })
    }
}


export async function login(state: LoginFormState, formData: FormData) {
  // Validate form fields
  const validatedFields = LoginFormSchema.safeParse({
    username: formData.get('username'),
    password: formData.get('password'),
  })

  console.log(validatedFields.error)

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/users/token`, {
    method: 'POST',
    body: formData
  })

  const response = await data.json()
  if (response.access_token) {
    (await cookies()).set("accessToken", response.access_token);
    redirect('/')
  } else {
    return {
      errors: {
        username: [response.detail.toUpperCase()],
        password: [response.detail.toUpperCase()]
      }
    }
  }
}


export async function getCurrentUser(options: { [key: string]: { [key: string]: string } }) {
  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/user`, {
    method: 'GET',
    ...options
  })

  const response = await data.json()
  return response
}


export async function searchUsers(query: string) {

  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  // try {
    const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/user/${query}`, {
      method: 'GET',
      ...options
    })

    const response = await data.json()
    console.log(response)
    if(data.status === 401){
      redirect('/login')
    } else {
      return response
    }
  // } catch {
    // throw Error
  // }


}