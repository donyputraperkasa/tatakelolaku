import type { Jenjang } from '../types'

// Link formulir Daftar / Tambah PTK per kelompok jenjang
const linkYayasan = 'https://forms.gle/tkd5cH2a9ML9x9Ax7' // TK, SD, SMP
const linkDinas = 'https://bit.ly/usulandapodikptkbaruswasta' // SMA, SMK
// password = 18121945

export const ptkLinks: Record<Jenjang, string> = {
  TK: linkYayasan,
  SD: linkYayasan,
  SMP: linkYayasan,
  SMA: linkDinas,
  SMK: linkDinas,
}

export function getPtkLink(jenjang: Jenjang): string {
  return ptkLinks[jenjang] || ''
}
