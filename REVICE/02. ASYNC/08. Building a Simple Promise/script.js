'use strict';

const lotteryPromise = new Promise(function (resolve, reject) {
  console.log(`Lottery draw is happening...`);

  setTimeout(function () {
    if (Math.random() >= 0.5) {
      resolve('You WIN 💰');
    } else {
      reject('You lost... 💸');
    }
  }, 5000);
});

lotteryPromise
  .then(response => console.log(response))
  .catch(error => console.error(error));

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

wait(1)
  .then(() => {
    console.log(`1 seconds passed`);
    return wait(1);
  })
  .then(() => {
    console.log(`2 seconds passed`);
    return wait(1);
  })
  .then(() => {
    console.log(`3 seconds passed`);
    return wait(1);
  })
  .then(() => {
    console.log(`4 seconds passed`);
    return wait(1);
  })
  .then(() => console.log(`I have waited for a few seconds`));

Promise.resolve('AbC').then(x => console.log(x));
Promise.reject(new Error('PROBLEM!')).catch(x => console.error(x));
