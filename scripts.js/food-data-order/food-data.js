export let foodItems = [];

/*
export function loadFoodItemsGrid(callback) {
  const xhr = new XMLHttpRequest();
   xhr.open('GET', 'http://localhost:3000');
    xhr.addEventListener('load', () => {
    foodItems = JSON.parse(xhr.response);
    callback();
  });
  xhr.send();

}

*/

//started using fetch now

export function fetchFoodData() {
  const promise = fetch('http://localhost:3000/api/foods');

  return promise
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      foodItems = data;
      return foodItems;
    });
}
