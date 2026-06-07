'use client'

import { useActionState } from 'react'
import styles from'./userlist.module.css'
import { removeUserFromGroup } from '@/app/actions/groups'
import { userListPropTypes } from '@/app/lib/definitions'




export const UserList = ({groupId,userList}: userListPropTypes) => {

  const [state, action, isPending] = useActionState(removeUserFromGroup, {}) 

  return (
    <ul className={styles.userList}>
      {userList.map((user) => <li key={user.id}><span>{user.username}</span><button className={isPending ? styles.disabledButton: ''} onClick={() => {action({groupId, userId:user.id })}}>REMOVE</button></li>)}
    </ul>
    )
}