export function getInsertionSortAnimations(arr) {
  const animations = [];
  let a = [...arr];

  for (let i = 1; i < a.length; i++) {
    let key = a[i];
    let j = i - 1;

    while (j >= 0 && a[j] > key) {
      animations.push([j + 1, j, "swap"]);
      a[j + 1] = a[j];
      j--;
    }

    a[j + 1] = key;
  }

  return animations;
}