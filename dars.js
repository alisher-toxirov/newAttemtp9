//дисктруризатсия массивов
// const arr = ['Alisher' , 15]
// const [name , age] = arr
// console.log(name, age);

//forEach
const letters = ["a", "b", "c", "d", "e"];
letters.forEach((element, index, array) => {
  // console.log(element);
  // console.log(index);
  // console.log(array);
});

//indexOf
const number = [1, 2, 5, 3, 4, 5];
// console.log(number.indexOf(2));
// console.log(number.indexOf(8)); //if element don't have return -1
// console.log(number.indexOf(5, 3));

//lastIndexOf
// console.log(number.lastIndexOf(5));
// console.log(number.lastIndexOf(5, 3));

//findIndex
const users = [
  { name: "Alisher", age: 13 },
  { name: "Aziz", age: 16 },
  { name: "Sardor", age: 17 },
];
console.log(
  users.findIndex((user) => {
    if (user.name === "Aziz") {
      return true;
    }
  }),
); //1

//includes
const numbers = [1, 2, 4 , 3, 4, 5 , 6];
console.log(numbers.includes(3)); //true
console.log(numbers.includes(4 ,5 )); //false

//some()
console.log(users.some((user) => user.name === 'Sardor'));
//Ест хотябы один элемент, который удовлетворяет условию

//every()
console.log(users.every((user) => user.age > 14));
//Все элементы должны удовлетворять условию

//find()
console.log(users.find((user) => user.name === 'Aziz'));
//Первый найденный элемент, который удовлетворяет условию

