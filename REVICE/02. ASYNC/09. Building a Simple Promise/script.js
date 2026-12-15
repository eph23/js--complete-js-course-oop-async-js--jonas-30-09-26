'use strict';

const lotteryPromise = new Promise(function (resolve, reject) {
  console.log(`Lottery draw is happening... wait for the result`);
  setTimeout(function () {
    if (Math.random() >= 0.5) {
      resolve(`You win! 🏆`);
    } else {
      reject(new Error(`You lost... 👎`));
    }
  }, 2000);
});

lotteryPromise
  .then(resolve => console.log(resolve))
  .catch(error => console.error(error));

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

wait(1)
  .then(() => {
    console.log(`I waited for 1 seconds`);
    return wait(1);
  })
  .then(() => {
    console.log(`I waited for 2 sec`);
    return wait(1);
  })
  .then(() => {
    console.log(`I waited for 3 sec`);
    return wait(1);
  })
  .then(() => {
    console.log(`I waited for 4 sec`);
    return wait(1);
  });

Promise.resolve('Resolve').then(x => console.log(x));
Promise.reject('Reject').catch(x => console.error(x));
