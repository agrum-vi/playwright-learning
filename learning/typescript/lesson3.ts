// // Задача 1

// const age: number = 23;
// const name: string = "Байсунгур";
// const isTestDone: boolean = true;
// console.log(`Меня зовут ${name}, мне ${age} года и мой тест пройден:${isTestDone} `)

// // Задача 2

// const browsers = ["chrome", "FireFox", "Opera", "Yandex", "Edge"];
// console.log(browsers.length)
// console.log(browsers[0]);
// console.log(browsers[browsers.length-1]);

// // Задача 3

// let testStatus: "passed"| "failed" | "blocked";
// testStatus = "failed"
// if(testStatus === "passed"){
//     console.log("Тест пройден")
// }else if(testStatus === "failed"){
//     console.log("Тест упал")
// }else if(testStatus === "blocked"){
//     console.log("Тест заблокирован")
// };

// // Задача 4

// const http = [200, 201, 404, 500, 403, 200]
// for (const https of http){
//     if (https >= 200 && https < 300){
//         console.log(`${https} - Успех`);
//     }else if (https >= 400 && https <500){
//         console.log(`${https} - Ошибка клиента`);
//     }else if (https >= 500 && https <600){
//         console.log(`${https} - Ошибка сервера`)
//     }
// }

// // Задача 5

//     let pass = 0;
//     let fail = 0;
// const results: ("passed" | "failed")[] = ["passed", "failed", "passed", "passed", "failed"];
// for (const result of results){
//     if (result === "passed"){
//         pass += 1;
//     }else if (result === "failed"){
//         fail += 1;
//     }
// }
// console.log(`Всего тестов: ${results.length}`)
// console.log(`Успешных тестов: ${pass}`)
// console.log(`Провальных тестов ${fail}`)
// console.log(`Успешность: ${Math.round((pass / results.length) * 100)}%`);