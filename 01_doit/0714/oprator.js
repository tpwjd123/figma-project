/* 산술연산자 0714 */

// {// let b; 
// let a, b;
// a = 2;
// b = 5;
// // console.log('a와 b를 더할때 + 연산자 =' + a + b);
// console.log(`a와 b를 더할때 + 연산자 =${a + b}`);     /* 위의 식의 단축식, 틸트`로 입력 */
// console.log(`"덧셈 +" ${a + b}`); 
// console.log(`"뺄셈 -" ${a - b}`);
// console.log(`"곱셈 *" ${a * b}`);
// console.log(`"나눗셈 /" ${a / b}`);
// console.log(`"나머지 %" ${a % b}`);
// console.log(`"1 증가 ++" ${++a}`);
// console.log(`"1 감소 --" ${--b}`);
// a = 10;     /* a값 재할당 */
// b = ++a + 5;    /* 11+ 5 =16 */
// console.log(b);
// console.log(`"제곱 **" ${2 ** 3}`);  /* 2의 세제곱 (2*2*2) */


// // 연산 결과에 따른 자료형 변환
// let t1 = '망고는';
// console.log(typeof t1);  /* string */
// let t2 = 5;
// console.log;(typeof t2);   /* number */
// let t3 = true;
// console.log(typeof t3);  /* boolean */
// console.log(`==================`);
// console.log(`${t1 + t2}의 자료형은 ${typeof t1 + t2}`); /* string+number=string */
// console.log;(`${typeof t1 * 1}`);     /* not a number => NaN */
// // 자료형을 변경하는 명령어
// let t4 = '10';
// console.log(`${typeof String(t3)}`);   /* string의 함수는 괄호안(t3)의 자료를 문자형으로 바꿔주는 함수, S 대문자로 써야함 */
// console.log(`${typeof Number(t3)}:${t3}`);  /* t3은 Number 괄호안(t3)의 자료를 숫자형으로 바꿈 */
// console.log(`${typeof Boolean(0)}:${Boolean(0)}`);
// }   /* 중괄호{} = 코드의 블럭 = 코드의 유효범위 */

/* 대입(할당)연산자 */
{
let a;
console.log(`= : 우항의 값을 좌항에 할당 ${a = 5} /// a의 값은 ${a}`);
// 복합대입연산자
a = '??';
let b = '***';
console.log(a += b);    /* a=a+b */
console.log(a -= b);    /* a=a-b */
}