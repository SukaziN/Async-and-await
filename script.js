let counter = 0;
function counter() {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve("Start" + counter);
    }, 1000),
  );
}
