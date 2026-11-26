//1470. Shuffle the Array
var shuffle = function (nums, n) {
  const number = [];
  const firstPart = nums.slice(0, n);
  const lastPart = nums.slice(n);

  firstPart.forEach((item, index) => {
    number.push(item);
    number.push(lastPart[index]);
  });
  return number;
};

console.log(shuffle([1, 2, 3, 4, 5, 6], 3));

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna