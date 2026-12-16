'use client'
import {useLocale} from 'next-intl'
import {ZahradkaSacky} from './ZahradkaSacky'

export function BylinkoveZahradyClient({akce = []}) {
  const en = useLocale() === 'en'
  return <ZahradkaSacky akce={akce} en={en} />
}
