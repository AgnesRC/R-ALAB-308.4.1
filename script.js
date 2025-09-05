let csvData= "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26"

let csvDataSplit = csvData.split ("\n")

for (let i = 0; i < csvDataSplit.length; i++){
    csvDataSplit[i]= csvDataSplit[i].split(",")
    console.log(csvDataSplit[i]);
}

console.log(csvDataSplit);




let csvArrColumn = csvDataSplit[0]
console.log(csvArrColumn);

let employeeArr = []
for (let i = 1; i < csvDataSplit.length; i++) {
    let csvArrRow = {}
    for (let j = 0; j < csvDataSplit[1].length; j++) {
        csvArrRow[csvArrColumn[j]] = csvDataSplit[i][j];
    }
    employeeArr.push(csvArrRow);
}


console.log(employeeArr);



employeeArr.pop()
console.log(employeeArr);

employeeArr.splice(1,0,{ id: "48", name: "Barry", occupation: "Runner", Age: "25" } )
console.log(employeeArr);

employeeArr.push({ id: "7", name: "Bilbo", occupation: "None", Age: "111" })
console.log(employeeArr);


let totalAge = 0

for (let i = 0; i < employeeArr.length; i++) {
    totalAge += Number(employeeArr[i].Age)
}

let averageAge = totalAge / employeeArr.length

console.log(averageAge);