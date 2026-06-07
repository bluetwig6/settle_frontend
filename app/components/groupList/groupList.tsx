import { getGroups } from "@/app/actions/groups"
import { GroupCard } from "@/app/components/groupCard/groupCard"
import styles from './groupList.module.css'

export const GroupList = async () => {
  const groups = await getGroups()
  return (
    <div className={styles.groupListWrapper}> 
    {groups?.map(group => <GroupCard key={group.id} memberCount={group.users.length} name={group.name} id={group.id}/>)}
    </div>
  )
}