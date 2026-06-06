export function getFallbackIconByText(text: string): string {
  const t = text.toLowerCase();

  if (t.includes("feliz") || t.includes("alegre")) return "Smile";
  if (t.includes("triste") || t.includes("choro") || t.includes("dor"))
    return "Frown";
  if (
    t.includes("água") ||
    t.includes("beber") ||
    t.includes("suco") ||
    t.includes("sede")
  )
    return "Droplets";
  if (
    t.includes("comer") ||
    t.includes("comida") ||
    t.includes("banana") ||
    t.includes("fome")
  )
    return "Utensils";
  if (t.includes("brincar") || t.includes("brinquedo") || t.includes("jogo"))
    return "ToyBrick";
  if (t.includes("banheiro") || t.includes("xixi") || t.includes("cocô"))
    return "Accessibility";

  return "HelpCircle";
}
