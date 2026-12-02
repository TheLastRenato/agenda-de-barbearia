import type { GalleryItem } from '../types'

/**
 * DADOS FICTÍCIOS — a galeria usa placeholders visuais gerados,
 * não fotos reais. Substituir por fotos próprias da barbearia,
 * com autorização de uso de imagem quando envolver clientes.
 */
export const galleryItems: GalleryItem[] = [
  { id: 'g1', category: 'corte', title: 'Corte degradê baixo' },
  { id: 'g2', category: 'barba', title: 'Barba desenhada' },
  { id: 'g3', category: 'combo', title: 'Corte + barba' },
  { id: 'g4', category: 'ambiente', title: 'Estação de atendimento' },
  { id: 'g5', category: 'corte', title: 'Corte texturizado' },
  { id: 'g6', category: 'combo', title: 'Corte + acabamento' },
  { id: 'g7', category: 'barba', title: 'Acabamento à navalha' },
  { id: 'g8', category: 'ambiente', title: 'Área de espera' },
]
