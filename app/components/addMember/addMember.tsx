'use client'

import { useEffect, useState } from 'react'
import { StatefulInputWithLabel } from '@/app/components/statefulInputWithLabel/statefulInputWithLabel'
import { useDebounce } from 'use-debounce'
import { searchUsers } from '@/app/actions/auth'
import { groupPropType, userListType } from '@/app/lib/definitions'
import styles from './addMember.module.css'
import { addUserToGroup } from '@/app/actions/groups'

export const AddMember = ({
  group
}: groupPropType) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState<userListType>([])
  const [debouncedSearchQuery] = useDebounce(searchQuery, 2000);

  const handleClick = (groupId: number, userId: number) => {
    addUserToGroup(groupId, userId)
  }

  useEffect(() => {
    if (debouncedSearchQuery !== "") {
      searchUsers(debouncedSearchQuery).then(returnedUsers => setResults(returnedUsers))
    }
    // action(debouncedSearchQuery)
  }, [debouncedSearchQuery])


  return (
    <>
      <StatefulInputWithLabel label={'USERNAME'} errors={[]} name='username' placeholder='ENTER USERNAME' value={searchQuery} handleValueChange={(e) => { setSearchQuery(e.target.value) }} type='text' />
      <section className={styles.listWrapper}>
        <div className={styles.memeberListHeadingWrapper}>
          <h4>USERS:</h4>
        </div>
        <ul className={styles.userList}>
          {results.map((user) => <li key={user.id}><span>{user.username}</span>{group?.users.map(user => user.id).includes(user.id)? 'USER ALREADY IN GROUP':<button className={""} onClick={() => { handleClick(group?.id, user.id) }}>ADD TO GROUP</button>}</li>)}
        </ul>
      </section>
    </>


  )
}