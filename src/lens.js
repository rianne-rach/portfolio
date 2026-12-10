import { createContext } from 'react'

// Which side of the site is showing: 'code' (Engineer) or 'score' (Musician).
export const LensContext = createContext({ lens: 'code', setLens: () => {} })
