export type Post = {
  id: number
  avatar: string
  picture: string
  date: string
  username: string
  caption: string
}

export type Comment = {
  id: number
  avatar: string
  date: string
  username: string
  caption: string
  related_post_id: number
}
