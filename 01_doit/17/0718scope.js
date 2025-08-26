/* var :선언, 초기화 전 참조시 끌어올림(hosting)*/
{var a;
a = 10;
console.log(a);   /* a변수의 초기화1*/
a = 'oo님 오셨어요';
console.log(a);   /* a변수의 초기화2 */

/* let. const, var
var: 재할당 o, 중복선언 o, 호이스팅o
let : 재할당 o, 중복선언 X, 호이스팅x
const: 재할당 x. 중복선언x, 호이스팅x
변수 함수값을 참조할수잇는 유효범위 -> scope
hoisting: SCOPE 가 끌어올려지는 현상 */

let b;
console.log(b);
b = 100;
console.log(b);
}

// {} -> 코드 블럭
let b = 500;
console.log(b);

