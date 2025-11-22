let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];

// 1. Using map()
function PrintDeveloperbyMap() {
  arr.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

// 2. Using forEach()
function PrintDeveloperbyForEach() {
  arr.forEach((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

// 3. Add new employee
function addData() {
  let newEmp = { id: 4, name: "susan", age: "20", profession: "intern" };
  arr.push(newEmp);
  console.log(arr);
}

// 4. Remove admin
function removeAdmin() {
  arr = arr.filter((emp) => emp.profession !== "admin");
  console.log(arr);
}

// 5. Concatenate new array
function ConcatinateArray() {
  let arr2 = [
    { id: 5, name: "alex", age: "22", profession: "developer" },
    { id: 6, name: "maria", age: "21", profession: "designer" },
    { id: 7, name: "rohan", age: "23", profession: "manager" }
  ];

  let finalArr = arr.concat(arr2);
  console.log(finalArr);
}
