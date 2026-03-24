function persons() {
  const person = {
    fullnames: "gratien tuyishimire",
    email: "gratien@gmail.com",
    age: 30,
  };

  const person2 = {
    fullnames: "Sandra",
    email: "gratien@gmail.com",
    age: 21,
  };

  const person3 = {
    fullnames: "James",
    email: "gratien@gmail.com",
    age: 30,
  };

  return { person, person2, person3 };
}

//
// if (person.age <= 21) {
//   console.log(person.fullnames);
// } else if (person2.age <= 21) {
//   console.log(person2.fullnames);
// } else if (person3.age <= 21) {
//   console.log(person3.fullnames);
// } else {
//   console.log("error");
// }

const { person, person2, person3 } = persons();

// function, parameter
//string, array, object, function
function verifyPersonalAge(param, func) {
  if (param.age <= 21) {
    // return param.fullnames;
    return func(param.fullnames);
  }
}

// function call
// const v1 = verifyPersonalAge(person);
// const v2 = verifyPersonalAge(person2);
// console.log(v2);
// const v3 = verifyPersonalAge(person3);

function displayPersonNames(names) {
  return names;
}
const v2 = verifyPersonalAge(person2, displayPersonNames);
console.log(v2);
// array of string
let color = ["red", "blue"];
// color[2] = 'green';
color.push("green", "black", "yellow");

// const newArr = color.filter((item) => item !== "black");
// console.log(color.length);

color.pop();
console.log(color);

// convert array of strings into array of object using map func

// push - add new item in the array
// pop // remove last item
// filter //
// map

// const newArr = color.map((item) => {
//   return { bus: item };
// });

// console.log(newArr);

// array of object
const personArray = [
  {
    fullnames: "gratien tuyishimire",
    email: "gratien@gmail.com",
    age: 30,
  },
  {
    fullnames: "Sandra",
    email: "gratien@gmail.com",
    age: 21,
  },
  {
    fullnames: "James",
    email: "gratien@gmail.com",
    age: 30,
  },
];

// My name is Gratien, Email is gratien@gmail.com and I am 21 Years old
console.log(
  `My name is ${personArray[0].fullnames}, Email is ${personArray[0].email} and I am ${personArray[0].age} years old`
);
