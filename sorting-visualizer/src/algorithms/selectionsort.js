export function getSelectionSortAnimations(arr) {
  const animations = [];
  let a = [...arr];

  for (let i = 0; i < a.length; i++) {
    let min = i;

    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[min]) min = j;
    }

    if (min !== i) {
      animations.push([i, min, "swap"]);
      [a[i], a[min]] = [a[min], a[i]];
    }
  }

  return animations;
}