// 1.객체리터럴{}
// 2.내장객체
// 1).사용자정의객체
// (1) DOM (문서객체모델)
// (2)document 객체
// (3)browser 객체
// (4)사용자 정의객체
const book = {
    // key: value
    title: '자바스크립트',
    pages: 50,
    // metod
    cart: function(n){
        console.log(`${this.title}책 ${n} 장바구니 추가`);
        
    }
};

console.log(book.title);
console.log(book.pages);
book.cart('1권');
// console.log();

