const tile = document.querySelectorAll('.tile');
const markO = document.querySelectorAll('.mark-o');
const markT = document.querySelectorAll('.mark-t');
let mark = 'X';
const marks = new Array(9).fill(null);

tile.forEach((button, i) => {
    button.addEventListener('click', (e) => {
    e.currentTarget.innerHTML = mark;
    button.setAttribute('disabled', 'true');
    marks[i] = mark;
    changeMark();
})})

function changeMark(){
    if (mark === 'X') {
        mark = 'O';
    } else {
        mark = 'X';
    }
}