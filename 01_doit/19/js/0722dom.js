// getElementsByClassName
addEventListener('DOMContentLoaded', () => {
    const one = document.getElementById("one");
    one.style.color = 'red';
    const hi = document.getElementsByClassName('highlight');
    // 배열자료형으로 반환됨
    console.log(hi);

    hi[0].textContent = "🍟🍟🍟🍟"
    for (let i = 0; i < hi.length; i++) {
        hi[i].textContent += "🥝🥝🥝🥝"
    }

    //=========================================

    // getElementsByTagName
    const ul = document.getElementsByTagName('ul');
    console.log(ul);
    const li = `<li>🍓🍓🍓동적추가</li>`
    for (let i = 0; i < ul.length; i++) {
        ul[i].innerHTML += li
    }

})





