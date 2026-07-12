export interface Continent {
  data: data
}

export interface data {
  objects: Country[]
}

export interface Country {
  name: name,
  borders: []
}

export interface name {
  common: string
}
