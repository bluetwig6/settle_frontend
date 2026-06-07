'use server'
import { cookies } from 'next/headers'
import { redirect, RedirectType } from 'next/navigation';
import { refresh } from 'next/cache'
import { GroupCreateFormSchema, GroupCreateFormState,  groupDetailType, groupDuesType, groupsType, groupType } from '../lib/definitions';



export async function getGroups(): Promise<groupsType | undefined> {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups`, {
    method: 'GET',
    ...options
  })

  try {
    const response = await data.json()
    console.log(response)
    return response
  } catch (e) {
    console.log(e)
  }
}

export async function getGroup(groupId: number): Promise<groupType> {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups/${groupId}`, {
    method: 'GET',
    ...options
  })

  // try {
    const response = await data.json()
    if (data.status === 401) {
      redirect('/', RedirectType.replace)
      return ({ error: { detail: response.detail } })
      
    } else {
      return { group: response }
    }
  // } catch (e) {
  //   console.log(e)
  // }
}

export async function getGroupDetails(groupId: number): Promise<groupDetailType> {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups/detail/${groupId}`, {
    method: 'GET',
    ...options
  })

  // try {
    const response = await data.json()
    if (data.status === 401) {
      redirect('/', RedirectType.replace)
    } else {
      return { detail: response }
    }
  // } catch (e) {
  //   console.log(e)
  // }
}

// find patterns for data fetching in nextjs
// extract timeline into a separate Component
// add a split component

export async function createGroup(state: GroupCreateFormState, formData: FormData) {

  // Validate form fields
  const validatedFields = GroupCreateFormSchema.safeParse({
    groupName: formData.get('groupName'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  } else {
    console.log(validatedFields)
  }

  const { groupName } = validatedFields.data
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups`, {
    method: 'POST',
    ...options,
    body: JSON.stringify({
      name: groupName
    })
  })

  const response = await data.json()
  console.log(response)
  redirect(`/group/${response.id}`)
}


type removeUserFromGroupType = {
  groupId: number,
  userId: number
}

export async function removeUserFromGroup(state: object, payload: removeUserFromGroupType) {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups/remove-user/${payload.groupId}/${payload.userId}`, {
    method: 'PUT',
    ...options
  })

  const response = await data.json()
  console.log(response)
  refresh()
  return ({})

}

export async function addUserToGroup(groupId: number, userId: number) {
    const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups/add-user/${groupId}/${userId}`, {
    method: 'PUT',
    ...options
  })

  const response = await data.json()
  refresh()
  return response
}


export async function getDroupDues(groupId: number): Promise<groupDuesType> {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  };

  const data = await fetch(`${process.env.BACKEND_API_ENDPOINT}/api/groups/split/${groupId}`, {
    method: 'GET',
    ...options
  })

  // try {
    const response = await data.json()
    if (data.status === 401) {
      redirect('/', RedirectType.replace)
    } else {
      return { dues: response }
    }
  // } catch (e) {
  //   console.log(e)
  // }
}