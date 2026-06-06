import { CAA_CARD_BUTTON_CLASS, GRID_COLUMNS } from "@/constants";

export function focusAdjacentCard(
  event: React.KeyboardEvent,
  index: number,
  totalButtons: number,
): void {
  const cards = document.querySelectorAll<HTMLButtonElement>(
    `.${CAA_CARD_BUTTON_CLASS}`,
  );
  let nextIndex = index;

  if (event.key === "ArrowRight") {
    nextIndex = (index + 1) % totalButtons;
  } else if (event.key === "ArrowLeft") {
    nextIndex = (index - 1 + totalButtons) % totalButtons;
  } else if (event.key === "ArrowDown") {
    nextIndex = index + GRID_COLUMNS;
    if (nextIndex >= totalButtons) nextIndex = index % GRID_COLUMNS;
  } else if (event.key === "ArrowUp") {
    nextIndex = index - GRID_COLUMNS;
    if (nextIndex < 0) {
      const rows = Math.ceil(totalButtons / GRID_COLUMNS);
      nextIndex = (rows - 1) * GRID_COLUMNS + index;
      if (nextIndex >= totalButtons) nextIndex -= GRID_COLUMNS;
    }
  } else {
    return;
  }

  event.preventDefault();
  cards[nextIndex]?.focus();
}
