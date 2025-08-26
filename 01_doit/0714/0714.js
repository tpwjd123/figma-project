/* 변수 x를 선언하고 숫자 1로 초기화 */
let x = 1;
/* 재할당 후위 증가연산자 */
console.log(`x++ : ${x++}`);   /* X=X+1 지금은 1, 다음실행때 재할당값(2)이 적용됨 */
console.log(x);

/* 재할당 전위 증가연산자 */
x = 1;
console.log(x);
console.log(`++x: ${++x}`);   /* 값이 재할당되는건데 즉시 반영됨(2) */
console.log(`${x++}`); /* 2(3)*/
console.log(`${x++}`); /* 3(4) */
console.log(`${++x}`); /* 5 */
console.log(`${--x}`); /* 4 */
console.log(`${x--}`); /* 4(3) */
console.log(`==============`);
console.log(`${x++}`); /* 3(4) */
console.log(`${--x}`); /* 3 */
