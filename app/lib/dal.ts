// app/lib/dal.ts
import { cache } from 'react'
import { cookies } from 'next/headers'
import { getCurrentUser } from '../actions/auth';

export const verifySession = cache(async () => {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken");

  const options = {
    headers: {
      Authorization: `Bearer ${token?.value}`,
    },
  };
 
  const response = await getCurrentUser(options);
  return {username: response.username, id: response.id}

})