/* === primitive === */
// 1. number //
let num1 = 1;
let num2 = 2;
// console.log(typeof num1);
let sum = num1 + num2; /* 연산자 */
console.log('sum:'+ sum + '///sum type:' + typeof sum);

/* 2. string */
let str1 = '월';
let str2 = '2';
let sum2 = str1 + str2;
let sum3 = num1 + num2 + str1;
console.log(sum3, typeof sum3);
/* 자바스크립트의 자료형은 값에 따라 결정됨(실행 후 결정)
동적타입언어(Dynamic type): 너무 유연해서 예측할 수 없는 버그가 발생함
 */
/* 타입스크립트: 자바스크립트의 슈퍼셋
정적타입언어(Static type): 자료형을 선언하고 사용
 */

// boolean
let fact = true;
let lie = false;
console.log(typeof fact, '/////', typeof lie);

// null
let temp = null;
console.log(typeof temp);
/* null은 객체타입(Object)으로 변환 */

// undefined
let noName;
console.log(typeof noName);