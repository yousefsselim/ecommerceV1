import {IPadination} from "./pagination.interface"

export interface ICategoriesResponse {
  results: number
  metadata: IPadination;
  data:  ICategories[]
}



export interface ICategories {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
