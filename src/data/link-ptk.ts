import type { Jenjang } from '../types'

// Link formulir Daftar / Tambah PTK per kelompok jenjang
const linkYayasan = '' // TK, SD, SMP
const linkDinas = '' // SMA, SMK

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
