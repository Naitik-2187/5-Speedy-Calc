// function calculate(value) {
//     let number1 = document.querySelector(".number-1");
//     let num1 = Number(number1.value);

//     let number2 = document.querySelector(".number-2");
//     let num2 = Number(number2.value);

//     if (value == '+') {
//         document.querySelector(".output").innerHTML = `
//             <p>Addition of ${num1} & ${num2} = ${num1 + num2}</p>
//         `;
//     } else if (value == '-') {
//         document.querySelector(".output").innerHTML = `
//             <p>Subtraction of ${num1} & ${num2} = ${num1 - num2}</p>
//         `;
//     } else if (value == '*') {
//         document.querySelector(".output").innerHTML = `
//             <p>Multiplication of ${num1} & ${num2} = ${num1 * num2}</p>
//         `;
//     } else if (value == '/') {
//         document.querySelector(".output").innerHTML = `
//             <p>Division of ${num1} & ${num2} = ${num1 / num2}</p>
//         `;
//     } else if (value == '%') {
//         document.querySelector(".output").innerHTML = `
//             <p>Modulo Of ${num1} & ${num2} = ${num1 % num2}</p>
//         `;
//     } else if (value == '+|-') {
//         let positive_num_1 = num1;
//         let positive_num1 = positive_num_1 * 2;

//         let negative_num_1 = num1;
//         let negative_num1 = negative_num_1 * (-2);

//         if (num1 > 0) {
//             document.querySelector(".output").innerHTML = `
//                 <p>Sign Change Of ${num1} = ${num1 - positive_num1}</p>
//             `;
//         } else if (num1 < 0) {
//             document.querySelector(".output").innerHTML = `
//                 <p>Sign Change Of ${num1} = ${num1 + negative_num1}</p>
//             `;
//         } else {
//             document.querySelector(".output").innerHTML = `
//                 <p>Sign Change Of 0 = 0</p>
//             `;
//         }
//     } else if (value == 'C') {
//         number1.value = '';
//         number2.value = '';
//         document.querySelector(".output").innerHTML = `
//             <p></p>
//         `;
//     } else if (value == 'clear') {
//         number1.value = '';
//         number2.value = '';
//         document.querySelector(".output").innerHTML = ``;
//     } else if (value == 'enter') {
//         document.querySelector(".output").innerHTML = `
//             <p>0</p>
//         `;
//         number1.value = '';
//         number2.value = '';
//     } else if (value == '+|-') {
//         document.querySelector(".output").innerHTML = `
//             <p>Selected Invalid Option</p>
//         `;
//     }
// }

// function calculate(value) {
//     let num1 = document.querySelector(".number-1");
//     // let num1 = Number(number1.value);

//     if (value == 'enter') {
//         let result = eval.num1;
//         console.log(result);
//     }
// }

let num = "";
function update() {
    document.querySelector(".inp-num").innerHTML = String(num);
}

update();

function clk(vs) {
    num += vs;
    console.log(num);
    update();
}

function calculate(value) {
    if (value == 'enter') {
        result = eval(num);
        console.log(result);
        document.querySelector(".inp-num").innerHTML = result;
    }
}