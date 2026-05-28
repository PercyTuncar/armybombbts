export type CountryKey = 'peru' | 'chile' | 'colombia' | 'argentina'

export type Review = {
  name: string
  country: string
  flag: string
  rating: number
  date: string
  text: string
  verified: boolean
}

export type ReviewsByRoute = {
  home: Review[]
  peru: Review[]
  chile: Review[]
  colombia: Review[]
  argentina: Review[]
}

export type ProductType = 'main' | 'complement'

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  type: ProductType
}

export type OrderData = {
  country: CountryKey
  cradle: boolean
  partsBts: boolean
  partsArmy: boolean
  productTotal: number
  subtotal: number
  totalPart1: number
  commission: number
  firstName: string
  lastName: string
  phone: string
  address: string
  city: string
  state: string
  postalCode: string
  hasAccount: boolean
  weverseEmail?: string
  weversePassword?: string
}
