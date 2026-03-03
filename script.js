// ============================================
//  JS CALL STACK DEMO
// ============================================

function first() {
    console.log("First function");
    second();
}

function second() {
    console.log("Second function");
    third();
}

function third() {
    console.log("Third function");
}

first();

// ============================================
//  JS IS SINGLE THREADED (Blocking Example)
// ============================================

function blockingTask() {
    const start = Date.now();
    while (Date.now() - start < 2000) {
        // Blocking for 2 seconds
    }
    console.log("Blocking task finished");
}

console.log("Start");
blockingTask();
console.log("End");

// ============================================
//  CALLBACK HELL EXAMPLE
// ============================================

function getUser(callback) {
    setTimeout(() => {
        console.log("User fetched");
        callback({ id: 1, name: "Suhas" });
    }, 1000);
}

function getOrders(userId, callback) {
    setTimeout(() => {
        console.log("Orders fetched");
        callback(["Order1", "Order2"]);
    }, 1000);
}

function getOrderDetails(order, callback) {
    setTimeout(() => {
        console.log("Order details fetched");
        callback({ order, status: "Delivered" });
    }, 1000);
}

// Callback Hell
getUser((user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0], (details) => {
            console.log("Final Details:", details);
        });
    });
});

// ============================================
//  REFACTORING WITH PROMISES
// ============================================

function getUserPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 2, name: "Developer" });
        }, 1000);
    });
}

function getOrdersPromise(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["Laptop", "Phone"]);
        }, 1000);
    });
}

function getOrderDetailsPromise(order) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!order) {
                reject("No order found!");
            } else {
                resolve({ order, status: "Shipped" });
            }
        }, 1000);
    });
}

// ============================================
//  then() and catch()
// ============================================

getUserPromise()
    .then(user => {
        console.log("User:", user);
        return getOrdersPromise(user.id);
    })
    .then(orders => {
        console.log("Orders:", orders);
        return getOrderDetailsPromise(orders[0]);
    })
    .then(details => {
        console.log("Order Details:", details);
    })
    .catch(error => {
        console.error("Error:", error);
    });

// ============================================
//  PROMISE CHAINING
// ============================================

function asyncTask(message, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(message);
            resolve();
        }, delay);
    });
}

asyncTask("Step 1", 1000)
    .then(() => asyncTask("Step 2", 1000))
    .then(() => asyncTask("Step 3", 1000))
    .then(() => console.log("All steps completed"))
    .catch(err => console.error(err));

// ============================================
//  RESULTS & ERRORS IN PROMISES
// ============================================

function divide(a, b) {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject("Cannot divide by zero");
        } else {
            resolve(a / b);
        }
    });
}

divide(10, 2)
    .then(result => console.log("Result:", result))
    .catch(err => console.error("Error:", err));

divide(10, 0)
    .then(result => console.log("Result:", result))
    .catch(err => console.error("Error:", err));