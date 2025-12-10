import type { ParsedContent } from '@nuxt/content'
import type { Avatar, Badge, Link } from '#ui/types'

export interface BlogPost extends ParsedContent {
  title: string
  description: string
  date: string
  image?: HTMLImageElement
  badge?: Badge
  authors?: ({
    name: string
    description?: string
    avatar: Avatar
  } & Link)[]
}

export interface IFiles {
  label?: string
  defaultExpanded?: boolean
  children?: IChild[]
}

export interface IChild {
  label?: string
  icon?: string
  id?: string
  role?: IRole | null
  info?: IInfo
}

export interface IInfo {
  createdAt?: Date
  ext?: string
  size: string
}

export interface IRole {
  id: string
  auth0Id: string
  name: string
}

export interface IUser {
  user_roles?: string[]
  user_menu?: IUserMenu[]
  nickname?: string
  name?: string
  picture?: string
  updated_at?: Date
  email?: string
  email_verified?: boolean
}

export interface IUserMenu {
  icon?: string
  items?: IUserItem[]
  label?: string
}

export interface IUserItem {
  icon?: string
  label?: string
  route?: string
}
