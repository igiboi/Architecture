export type ArchitecturalStyle =
  | 'Gothic'
  | 'Baroque'
  | 'Modernist'
  | 'Art Deco'
  | 'Neoclassical'
  | 'Contemporary'
  | 'Renaissance'
  | 'Islamic'
  | 'Ancient'
  | 'Brutalist'

export type Continent =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania'

export interface BuildingCoordinates {
  latitude: number
  longitude: number
}

export interface Building {
  id: string
  name: string
  architect: string
  yearBuilt: number
  architecturalStyle: ArchitecturalStyle
  continent: Continent
  city: string
  country: string
  coordinates: BuildingCoordinates
  description: string
  imageUrl: string
}

export interface ActiveFilters {
  architecturalStyle: ArchitecturalStyle | 'All'
  continent: Continent | 'All'
}
