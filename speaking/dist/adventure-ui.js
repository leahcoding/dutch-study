(() => {
  const map = window.DutchAdventure;
  const companion = window.DutchCompanion;
  const cards = window.DutchPractice.cards;
  const markers = document.getElementById('map-landmarks');
  function render() {
    const state = companion.getState();
    document.getElementById('fish-total').textContent = String(state.fishAwards.length);
    markers.replaceChildren();
    for (const place of map.places) {
      const group = cards.filter(card => card.category === place.category);
      const practiced = group.filter(card => state.cards[card.audioId]).length;
      for (const hotspot of [place, ...(place.aliases || [])]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'map-pin';
        button.dataset.place = place.id;
        button.style.left = `${hotspot.x}%`;
        button.style.top = `${hotspot.y}%`;
        const label = hotspot.label ? `${hotspot.label}（${place.name}）` : place.name;
        button.setAttribute('aria-label', `${label}，${place.category}，练过 ${practiced} / ${group.length} 题`);
        button.addEventListener('click', () => companion.enterPlace(place.id));
        markers.append(button);
      }
    }
  }
  window.DutchMap = { render };
  render();
})();
