let csvData= "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26"

let csvDataSplit = csvData.split ("\n")

for (let i = 0; i < csvDataSplit.length; i++){
    csvDataSplit[i]= csvDataSplit[i].split(",")
    console.log(csvDataSplit[i]);
}

console.log(csvDataSplit);

// [
//   ["ID", "Name", "Occupation", "Age"],
//   ["42", "Bruce", "Knight", "41"],
//   ["57", "Bob", "Fry Cook", "19"],
//   ["63", "Blaine", "Quiz Master", "58"],
//   ["98", "Bill", "Doctor’s Assistant", "26"],
// ];





// How do we get here in the console??
let employeeArr = [
    {id:"42", name: "Bruce", occupation: "Knight", age: "41"},
    {id: "57", name: "Bob", occupation: "Fry Cook", age: "19"},
    {id: "63", name: "Blaine", occupation: "Quiz Master", age: "58"},
    {id: "98", name: "Bill", occupation: "Doctor’s Assistant", age: "26"},
  ];




console.log(employeeArr);

employeeArr.pop()
console.log(employeeArr);

employeeArr.splice(1,0,{ id: "48", name: "Barry", occupation: "Runner", age: "25" } )
console.log(employeeArr);

employeeArr.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" })
console.log(employeeArr);


let totalAge = 0

for (let i = 0; i < employeeArr.length; i++) {
    totalAge += Number(employeeArr[i].age)
}

let averageAge = totalAge / employeeArr.length

console.log(averageAge);

