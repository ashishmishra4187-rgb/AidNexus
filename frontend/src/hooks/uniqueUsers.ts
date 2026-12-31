import type { User } from '../pages/Inventory'

export function uniqueUsers(rows:User[]){
  const accounts = new Map<string,User>()
  for (const user of rows) {
    const email = user.email.trim().toLowerCase()
    if (!accounts.has(email)) accounts.set(email,user)
  }
  return [...accounts.values()]
}
