'use client'

import { useActionState } from "react"
import { InputWithLabel } from "../components/inputWithLabel/inputWithLabel"
import { LargeButton } from "../components/largeButton/largeButton"
import { createGroup } from "../actions/groups"

export default function CreateGroup() {

  const [state, action] = useActionState(createGroup, undefined) // need to read about this hook

  return(
    <form action={action}>
      <InputWithLabel name="groupName" label="GROUP NAME" placeholder="GROUP NAME" errors={state?.errors.groupName} type="text"/>
      <LargeButton type="submit">CREATE GROUP</LargeButton>
    </form>
  )
}