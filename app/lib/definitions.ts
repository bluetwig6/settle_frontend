import * as z from 'zod'

export const SignupFormSchema = z.object({
  username: z
    .string()
    .min(2, { error: 'USERNAME MUST BE ATLEAST 2 CHARACTERS LONG' })
    .trim(),
  email: z.email({ error: 'PLEASE ENTER A VALID EMAIL' }).trim(),
  password: z
    .string()
    .min(8, { error: 'PASSWORD MUST BE ATLEAST 8 CHARACTERS LONG' })
    .regex(/[a-zA-Z]/, { error: 'PASSWORD MUST CONTAIN ATLEAST 1 LETTER' })
    .regex(/[0-9]/, { error: 'PASSWORD MUST CONTAIN ATLEAST 1 NUMBER' })
    .regex(/[^a-zA-Z0-9]/, {
      error: 'PASSWORD MUST CONTAIN ATLEAST 1 SPECIAL CHARACTER',
    })
    .trim(),
})

export type SignUpFormState =
  | {
    errors?: {
      name?: string[]
      email?: string[]
      password?: string[]
    }
    message?: string
  }
  | undefined


export const LoginFormSchema = z.object({
  username: z
    .string()
    .min(1, 'ENTER A USERNAME')
    .trim(),
  password: z
    .string()
    .min(1, 'ENTER A PASSWORD')
    .trim(),
})

export type LoginFormState =
  | {
    errors?: {
      username?: string[]
      password?: string[]
    }
    message?: string
  }
  | undefined



export type groupsType = {
  id: number,
  name: string,
  users: { username: string, id: number, email: string }[]
}[]

export type groupType =
  {
    error?: { detail: string },
    group?: {
      id: number,
      name: string,
      users: { username: string, id: number, email: string }[],
      created_at: string,
      expenses: {
        group_id: number,
        title: string,
        id: number,
        created_at:string,
        contributions: {
          id: number,
          contributor: {
            id: number,
            username: string
          },
          amount: number
        }[]
      }[],
      payments: {
        id:number,
        amount: number,
        created_at: string,
        payer: {
          id: number,
          username: string
        },
        payee: {
          id: number,
          username: string
        }
      }[]
    }
  }

export type groupDetailType = {
  error?: { detail: string },
  detail?: {
    id: number,
    name: string,
    member_count: number,
    expense_count: number,
  }
}

export type groupDuesType = {
  error?: { detail: string },
  dues?: {
    sender_id: number,
    sender_username: string,
    receiver_id: number,
    receiver_username: string,
    amount: number
  }[]
}


export type groupPropType =
  {
    group: {
      id: number,
      name: string,
      users: { username: string, id: number, email: string }[]
    }
  }

export type RecordPaymentPropType = {
  group: {
    id: number,
    name: string,
    users: { username: string, id: number, email: string }[]
  }
  currentUserId: number
}

export const GroupCreateFormSchema = z.object({
  groupName: z
    .string()
    .min(1, 'ENTER A GROUP NAME')
    .trim(),
})


export type GroupCreateFormState =
  | {
    errors?: {
      groupName?: string[]
    }
    message?: string
  }
  | undefined

export const ExpenseCreateFormSchema = z.object({
  title: z
    .string()
    .min(1, 'ENTER A GROUP TITLE')
    .trim(),
  groupId: z
    .string()
    .min(1, 'ENTER A GROUP TITLE'),
})

export type ExpenseCreateFormState =
  | {
    errors?: {
      title?: string[]
    }
    message?: string
  }
  | undefined

export const ItemAddFormSchema = z.object({
  title: z
    .string()
    .min(1, 'ENTER A TITLE')
    .trim(),
  amount: z.preprocess((amountString: string) => parseInt(amountString), z.int()),
  expenseId: z.string(),
  userIds: z.preprocess((userIds: string[] | string) => {
    if (!userIds) {
      return null
    }
    if (typeof userIds === 'string') {
      return [parseInt(userIds)]
    } else if (typeof userIds === 'object') {
      return userIds.map(idString => parseInt(idString))
    } else {
      return userIds
    }
  }, z.array(z.int(), 'Select atleast one user').nonempty('Select atleast one user'))
})

export const RecordPaymentFormSchema = z.object({
  amount: z.preprocess((amountString: string) => parseInt(amountString), z.int()),
  groupId: z.string(),
  payerId: z.preprocess((userId: string) => {
    if (!userId) {
      return null
    }
    if (typeof userId === 'string') {
      return parseInt(userId)
    } else {
      return userId
    }
  }, z.int()),
  payeeId: z.preprocess((userId: string) => {
    if (!userId) {
      return null
    }
    if (typeof userId === 'string') {
      return parseInt(userId)
    } else {
      return userId
    }
  }, z.int())
})

export const AddContributionFormSchema = z.object({
  amount: z.preprocess((amountString: string) => parseInt(amountString), z.int()),
  expenseId: z.preprocess((expenseId: string) => parseInt(expenseId), z.int()),
  contributorId: z.preprocess((contributorId: string) => {
    console.log(contributorId)
    if (!contributorId) {
      return null
    }
    if (typeof contributorId === 'string') {
      console.log(contributorId)
      return parseInt(contributorId)
    } else {
      return contributorId
    }
  }, z.int()),
})

export type RecordPaymentFormState =
  | {
    errors?: {
      amount?: string[],
      payerId?: string[],
      payeeId?: string[],
      groupId?: string[]
    }
    message?: string
  }
  | undefined


export type ItemAddFormState =
  | {
    errors?: {
      title?: string[],
      amount?: string[],
      expenseId?: string[],
      userIds?: string[]
    }
    message?: string
  }
  | undefined

export type AddContributionFormState =
  | {
    errors?: {
      amount?: string[],
      expenseId?: string[],
      contributorId?: string[]
    }
    message?: string
  }
  | undefined


export type userListPropTypes = {
  groupId: number,
  userList: {
    id: number,
    username: string,
  }[]
}

export type addMemberPropType = {
  params: Promise<{ slug: string }>
}

export type addItemUserType = {
  id: number,
  username: string,
  email: string
}

export type userListType = {
  id: number,
  username: string,
}[]

export type itemType = {
  id: number,
  title: string,
  amount: number,
  expense_id: number,
  users: {
    id: number,
    username: string,
    email: string
  }[]
}

export type itemCardPropType = {
  item: itemType,
  handleDelete: (id: number, title:string) => null | void
}

export type contributionType = {
  "id": number,
  "amount": number,
  "created_at": string,
  "updated_at": string,
  "contributor_id": number,
  "expense_id": number,
  "contributor": {
    "username": string,
    "created_at": string,
    "email": string,
    "id": number,
    "updated_at": string
  }
}

export type contributionCardPropType = {
  contribution: contributionType
}

export type expenseWithItemsAndSplitType =
  {
    error?: { detail: string },
    expense?: {
      title: string,
      id: number,
      group_id: number,
      items: itemType[]
      contributions: contributionType[],
      split: {
        splits: {
          sender_id: number,
          sender_username: string,
          receiver_id: number,
          receiver_username: string,
          amount: number
        }[],
        error?: string
      }
    }
  }