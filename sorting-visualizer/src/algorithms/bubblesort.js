export function getBubbleSortAnimations(array) {
  const animations = [];
  let arr = [...array];

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      // 🔴 compare
      animations.push([j, j + 1, "compare"]);

      // 🔵 revert color
      animations.push([j, j + 1, "revert"]);

      if (arr[j] > arr[j + 1]) {
        // 🔁 swap
        animations.push([j, j + 1, "swap"]);
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }

    // ✅ mark sorted (optional but cool)
    animations.push([arr.length - i - 1, null, "sorted"]);
  }

  return animations;
}