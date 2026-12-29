const LIGHT_THRESHOLD = 150

// Texto escuro em cor clara e branco em cor escura (fórmula YIQ sobre #RRGGBB)
function getTextColor(hex: string) {
  const rgb = parseInt(hex.slice(1), 16)
  const red = rgb >> 16
  const green = (rgb >> 8) & 255
  const blue = rgb & 255
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000

  return brightness > LIGHT_THRESHOLD ? '#111111' : '#ffffff'
}

export function getAvatarStyle(color: string) {
  return {
    backgroundColor: color,
    borderColor: `color-mix(in srgb, ${color} 65%, black)`,
    color: getTextColor(color),
  }
}
