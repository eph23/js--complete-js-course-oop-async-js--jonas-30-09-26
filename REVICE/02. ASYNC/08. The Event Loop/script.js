'use strict';

/* const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

const renderError = function (message) {
  countriesContainer.insertAdjacentText('beforeend', message);
};

const renderCountry = function (data, className = '') {
  const html = `
          <article class="country ${className}">
               <img class="country__img" src="${data.flags.png}" />
               <div class="country__data">
                    <h3 class="country__name">${data.name}</h3>
                    <h4 class="country__region">${data.region}</h4>
                    <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(2)}M</p>
                    <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
                    <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
               </div>
               
          </article>
  `;

  countriesContainer.insertAdjacentHTML('beforeend', html);
};

const getJSON = function (url, errorMsg = 'Something went wrong') {
  return fetch(url).then(response => {
    if (!response.ok) {
      throw new Error(`${errorMsg} (${response.status})`);
    }
    return response.json();
  });
};

const getCountryData = function (country) {
  getJSON(`https://countries.dev/name/${country}`, '❗Country not found')
    .then(data => {
      renderCountry(data[0]);
      const neighbor = data[0].borders[0];

      if (!neighbor) throw new Error(`No neighbors found}`);

      return getJSON(
        `https://countries.dev/alpha/${neighbor}`,
        '❓Neighbor not found',
      );
    })
    .then(neighborData => renderCountry(neighborData, 'neighbour'))
    .catch(error => {
      renderError(`⚠️ Something went wrong... ${error.message}`);
    })
    .finally(() => {
      countriesContainer.style.opacity = 1;
    });
};

btn.addEventListener('click', function () {
  getCountryData('bangladesh');
});
 */

console.log(`Test start`);
setTimeout(() => console.log(`0 sec timer`), 0);

Promise.resolve(`Resolved promise 1`).then(response => console.log(response));

Promise.resolve(`Resolved promise 2`).then(response => {
  for (let i = 0; i < 3000000000; i++) {}
  console.log(response);
});

console.log(`Test end`);
