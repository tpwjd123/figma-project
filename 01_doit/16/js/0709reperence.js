/* reperence */
/* 1.배열 */
let zoo = [];
console.log(typeof zoo);
// 배열도 객체(Object)타입에 속함
zoo = ['koala'];
console.log(zoo);
zoo = ['dog'];   /* 값의 재할당이 이루어지면서 배열내의 값이 수정됨 */
console.log(zoo);
zoo.push('koala');
console.log(zoo);
zoo.push('cat');
console.log(zoo);
zoo.push('뚱이')
console.log(zoo);
zoo.pop();
console.log(zoo);
console.log(zoo[0]);
console.log(zoo[zoo.length - 1]);
/* function */
function wash(x) {
    return x + 5;
};
console.log(wash("티셔츠"));
console.log(typeof wash);

// object
const person = {
    /* 키(key): 벨류(value) */
    todos: ['학원가기', '점심먹기'],
    name: '뚱이',
    age: 5,
    action: function () { 
        console.log("스폰지밥놀자")
    }
}
/* 객체에 저장된 함수를 메서드라고 부른다.
함수의 호출방식 => 식별자()
메서드의 호출방식 => 식별자.키값()
함수는 메서드를 포함한다.  
*/
console.log(person.name);
person.action();