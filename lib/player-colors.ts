export function getPlayerHue(playerName: string) {
  return Array.from(playerName.toLowerCase()).reduce((total, char, index) => total + char.charCodeAt(0) * (index + 17), 0) % 360;
}

export function getPlayerAccent(playerName: string) {
  return `hsl(${getPlayerHue(playerName)}, 82%, 60%)`;
}

export function getPlayerAccentTint(playerName: string, alpha: number) {
  return `hsla(${getPlayerHue(playerName)}, 82%, 60%, ${alpha})`;
}
