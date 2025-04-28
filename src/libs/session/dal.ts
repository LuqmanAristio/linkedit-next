import 'server-only'
import { cookies } from 'next/headers'
import { cache } from 'react'
import { redirect } from 'next/navigation';
import { decodeJWT } from '../../helper/decrypt';

export const verifySession = cache(async () => {
  const cookie = (await cookies()).get('session')?.value
  const session = decodeJWT(cookie || ``)

  if (!session?.userId) {
    redirect('/login')
  }

  return { isAuth: true, userId: session.userId }
})
