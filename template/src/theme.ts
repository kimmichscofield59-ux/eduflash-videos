// Charte graphique EduFlash
export const C = {
  bg1: '#0A0F2C',
  bg2: '#18104A',
  card: 'rgba(255,255,255,0.06)',
  cardBorder: 'rgba(255,255,255,0.14)',
  text: '#F4F6FF',
  dim: 'rgba(244,246,255,0.55)',
  yellow: '#FFC83D',
  cyan: '#3DD9FF',
  pink: '#FF5C8A',
  green: '#4BE3A0',
  violet: '#8B6CFF',
};
export const colorOf = (name?: string) =>
  ({ yellow: C.yellow, cyan: C.cyan, pink: C.pink, green: C.green, violet: C.violet } as Record<string, string>)[
    name || 'cyan'
  ] || C.cyan;
export const FONT_TITLE = 'Poppins, Inter, sans-serif';
export const FONT_BODY = 'Inter, sans-serif';
