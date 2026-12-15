'use client'
import Image from 'next/image'
import {useLocale} from 'next-intl'
import {TRUHLIKY as TRUHLIKY_CS} from './data'
import {TRUHLIKY as TRUHLIKY_EN} from './data-en'
import {UvodKucharka} from './UvodKucharka'
import {DesignProvider, GLOBAL_CSS, Stranka, Sekce, useDesign} from './design'
import {VZORY, VZORY_CSS} from './vzory'
import {sekceStranky, textyStranky} from './obsah'
import {ZahradkaSacky} from './ZahradkaSacky'

const LOGA = [
  ['/logoeu.png', 'European Union', 160, 52], ['/logoesc.png', 'European Solidarity Corps', 180, 60], ['/logodzs.png', 'DZS', 200, 48],
  ['/czulogo.png', 'Czech University of Life Sciences', 160, 44], ['/logopraha6.png', 'Praha 6', 120, 44],
]

function Podekovani({T}) {
  const {ton} = useDesign()
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 28}}>
      <p style={{margin: 0, fontSize: 16, lineHeight: 1.65, color: ton.body}}>
        {T.pre} <strong style={{color: ton.heading}}>{T.org}</strong> {T.mid} <strong style={{color: ton.heading}}>{T.prog}</strong>.
      </p>
      <div style={{display: 'flex', gap: 'clamp(20px,3vw,40px)', alignItems: 'center', flexWrap: 'wrap'}}>
        {LOGA.map(([src, alt, w, h]) => <Image key={src} src={src} alt={alt} width={w} height={h} style={{height: h, width: 'auto', objectFit: 'contain'}} />)}
      </div>
      <p style={{margin: 0, fontSize: 13, lineHeight: 1.6, color: ton.muted, maxWidth: 720}}>{T.disclaimer}</p>
    </div>
  )
}

function Obsah({truhliky, isEN, akce}) {
  const {v} = useDesign()
  const Vzor = VZORY[v.vzor] ?? VZORY.sloupce
  const texty = textyStranky(isEN)
  return (
    <Stranka>
      <UvodKucharka truhliky={truhliky} isEN={isEN} />
      {sekceStranky(isEN, akce).map((s) => <Vzor key={s.id} s={s} texty={texty} />)}
      <Sekce slot="eu" maly><Podekovani T={texty.eu} /></Sekce>
    </Stranka>
  )
}

export function BylinkoveZahradyClient({akce = [], varianta = 'a'}) {
  const isEN = useLocale() === 'en'
  // Česká verze má nový design „Sáčky“; anglická zatím zůstává na předchozím, dokud nebude přeložená.
  if (!isEN) return <ZahradkaSacky akce={akce} />
  return (
    <DesignProvider varianta={varianta}>
      <style>{GLOBAL_CSS + VZORY_CSS}</style>
      <Obsah truhliky={isEN ? TRUHLIKY_EN : TRUHLIKY_CS} isEN={isEN} akce={akce} />
    </DesignProvider>
  )
}
