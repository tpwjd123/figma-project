/* 비교연산자
피연산자 2개의 값을 비교후 참/거짓반환
주로 조건문에 사용 */

let x = 10;
let y = 20;
console.log(`x>y는? ${x > y}`);  /* 좌항(x=10)의 값이 우항보다 크다?  false 거짓 */
console.log(`x<y는? ${x < y}`);  /* 좌항(x=10)의 값이 우항보다 작다?  true 참 */
console.log(`x>=y는? ${x >= y}`);  /* 좌항(x=10)의 값이 우항보다 크거나 같다(이상)?  false 거짓 */
console.log(`x<=y는? ${x <= y}`);  /* 좌항(x=10)의 값이 우항보다 작거나 같다(이하)?  true 참 */
x = '20';
console.log(`x==y는? ${x == y}`); /* '20' == 20 좌항과 우항의 값이 같다?(문자열이여도 값만 같으면 참) true */
console.log(`x===y는? ${x === y}`); /* 좌항과 우항의 값과 자료형까지 같다? false */
// !not 연산자
console.log(`x!=y는? ${x != y}`);    /* '20'!=20 좌항과 우항의 값이 다르다? false */
console.log(`x!==y는? ${x !== y}`);    /* '20'!==20 좌항과 우항의 값과 자료형이 다르다? true */

/*    논리(이항)연산자 &&, || ,!    */
let z = true;
let w = true;
let v = false;
console.log(!z);      /*! 부정 not연산자(~가 아니다) :  z의 값(true)을 반대로 뒤집어줌 즉 false */
console.log(`z&&w&&v: ${z && w && v}`);    /* && and연산자(피연산자의 값이 모두 true이면 true) */
console.log(`z||v : ${z || v}`);    /* || or연산자(피연산자 중 하나라도 true이면 true) */
