export function getMergeSortAnimations(arr) {
  const animations = [];
  let a = [...arr];

  function mergeSort(start, end) {
    if (start >= end) return;

    let mid = Math.floor((start + end) / 2);
    mergeSort(start, mid);
    mergeSort(mid + 1, end);
    merge(start, mid, end);
  }

  function merge(start, mid, end) {
    let temp = [];
    let i = start, j = mid + 1;

    while (i <= mid && j <= end) {
      if (a[i] < a[j]) temp.push(a[i++]);
      else temp.push(a[j++]);
    }

    while (i <= mid) temp.push(a[i++]);
    while (j <= end) temp.push(a[j++]);

    for (let k = start; k <= end; k++) {
      animations.push([k, temp[k - start], "overwrite"]);
      a[k] = temp[k - start];
    }
  }

  mergeSort(0, a.length - 1);
  return animations;
}