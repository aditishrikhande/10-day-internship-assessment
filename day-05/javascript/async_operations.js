// Day 5 - Asynchronous JavaScript

// 1. Callback Function
function greetEmployee(name, callback) {
    console.log("Hello " + name);
    callback();
}

function showMessage() {
    console.log("Welcome to Employee Dashboard!");
}

greetEmployee("Aditi", showMessage);


// 2. Promise
function getEmployee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                id: 101,
                name: "Aditi",
                department: "IT"
            });
        }, 1000);
    });
}

getEmployee()
    .then(employee => {
        console.log("Promise Result:", employee);
    })
    .catch(error => {
        console.log("Error:", error);
    });


// 3. Async/Await
async function displayEmployee() {
    try {
        const employee = await getEmployee();
        console.log("Async/Await Result:", employee);
    } catch (error) {
        console.log("Error:", error);
    }
}

displayEmployee();


// 4. Error Handling
try {
    let result = 10 / 0;
    console.log("Division Result:", result);

    if (!Number.isFinite(result)) {
        throw new Error("Invalid division result");
    }
} catch (error) {
    console.log("Caught Error:", error.message);
}


// 5. Event Loop Example
console.log("Start");

setTimeout(() => {
    console.log("Timeout Executed");
}, 0);

console.log("End");