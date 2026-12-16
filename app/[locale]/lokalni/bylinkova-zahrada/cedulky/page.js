import {Cedulky} from '../ZahradkaSacky'

// Tisková stránka s QR cedulkami k truhlíkům. Není v menu ani ve vyhledávačích.
export const metadata = {
  title: 'Cedulky k truhlíkům',
  robots: {index: false, follow: false},
}

export default function CedulkyPage() {
  return <Cedulky />
}
