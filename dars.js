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
const number1 = [1, 2, 5, 3, 4, 5];
// console.log(number1.indexOf(2));
// console.log(number1.indexOf(8)); //if element don't have return -1
// console.log(number1.indexOf(5, 3));

//lastIndexOf
// console.log(number1.lastIndexOf(5));
// console.log(number1.lastIndexOf(5, 3));

//findIndex
const users = [
  { name: "Alisher", age: 15 },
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

//filter()
console.log(users.filter((user) => user.age > 15 || user.name === 'Alisher'));
//Находит елементы, которые удovлетворяют условию


//map()
const newUsers = users.map((user) => {
  return user});
console.log(newUsers);
//Создает новый массив, который состоит из результатова

//reduce()
const sum = users.reduce((user , age) => {
  return user + age.age
}, 0);
console.log(sum / users.length);

//reverse()
const reversedNumbers = numbers.reverse();
console.log(reversedNumbers);

//sort()

const number = [50 , 5 , 789]

const sortedNumbers = number.sort();
console.log(sortedNumbers);