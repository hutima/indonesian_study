// Queue identity includes direction; saved progress keeps the canonical word ID.
export function reviewIdentity(id, direction = 'i2e') {
  const match = typeof id === 'string' ? id.match(/^(.+)::(i2e|e2i)$/) : null;
  const selected = typeof direction === 'function' ? direction(id) : direction;
  return { id: match ? match[1] : id, direction: match ? match[2] : selected === 'e2i' ? 'e2i' : 'i2e' };
}

export function reviewCards(cards, mode) {
  if (mode !== 'random') return cards;
  return cards.flatMap(card => ['i2e', 'e2i'].map(direction => ({
    ...card, id: `${card.id}::${direction}`, canonicalId: card.id, reviewDirection: direction
  })));
}
