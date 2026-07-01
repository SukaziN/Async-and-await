let count = 0;
function counter(count) {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve(++count);
    }, 1000),
  );
}
async function addOne(count) {
  const increment = await counter(count);
  console.log(increment);
}
addOne(count);
addOne(++count);
addOne(++count);
addOne((count += count));
