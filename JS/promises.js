//Promise - Obj that manages asynchronous operations
// new Promise(resolve, reject) => {asynchronous code}

//Async/Await - Async = makes function return a promise
//            - Await = makes async function wait for a promise

// function task_1(callback) {
//   setTimeout(() => {
//     console.log("Task 1 completed");
//     callback();
//   }, 3000);
// }

// function task_2(callback) {
//   setTimeout(() => {
//     console.log("Task 2 completed");
//     callback();
//   }, 1000);
// }

// function task_3(callback) {
//   setTimeout(() => {
//     console.log("Task 3 completed");
//     callback();
//   }, 2000);
// }

//Callback hell - if the below condition is for too many functions
// task_1(() => {
//   task_2(() => {
//     task_3(() => {
//       console.log("All tasks completed");
//     });
//   });
// });

function task_1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const task1_done = true;
      if (task1_done) {
        resolve("Task 1 completed");
      } else {
        reject("Task 1 failed");
      }
    }, 3000);
  });
}

function task_2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const task2_done = true;
      if (task2_done) {
        resolve("Task 2 completed");
      } else {
        reject("Task 2 failed");
      }
    }, 1000);
  });
}

function task_3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const task3_done = false;
      if (task3_done) {
        resolve("Task 3 completed");
      } else {
        reject("Task 3 failed");
      }
    }, 2000);
  });
}

// task_1().then(value => {console.log(value); return task_2()})
//         .then(value => {console.log(value); return task_3()})
//         .then(value => {console.log(value); console.log("All done!")})
//         .catch(error => console.error(error));

async function tasks() {
  try {
    const task1_result = await task_1();
    console.log(task1_result);
    const task2_result = await task_2();
    console.log(task2_result);
    const task3_result = await task_3();
    console.log(task3_result);

    console.log("All done!");
  } 
  catch (error) {
    console.error(error);
  }
}

tasks();
