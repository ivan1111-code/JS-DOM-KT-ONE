for (let key of document.querySelectorAll('td')) {
    key.style.background = 'none'
}


const count = 30;
let random = [];
for (let i = 0; i < count; i++) {
    let n = Math.floor(Math.random() * (99 - 0 + 1)) + 0;
    random.push(n)
}


let table = document.getElementById('main_table')
let i = 0;
let c = 0;
let r = 0;
while (i < 30) {
    let a = random[i]
    table.rows[r].cells[c].innerHTML = random[i]
    if (a >= 50) {
        table.rows[r].cells[c].style.background = 'orange'
    }

    c++;
    if (c === 5) {
        c = 0
        r++
    }
    i++;
}






function genrt(td) {
    let n = Math.floor(Math.random() * (99 - 0 + 1)) + 0;
    td.innerHTML = n;
    if (n >= 50) {
        td.style.background = 'orange'
        return td
    } else {
        return td
    }
}
let n = 0;
let s = 0;
let y = 0;
function foo() {
    if (y === 0) {
        table.innerHTML += `<tr class="tr${n}"></tr>`
    } else if (y === 5) {
        n++;
        y = 0;
        table.innerHTML += `<tr class="tr${n}"></tr>`
    }
    let tr = document.querySelector(`.tr${n}`)
    tr.innerHTML += `<td class=td${s}></td>`
    let td = document.querySelector(`.td${s}`)
    genrt(td)
    y++;
    s++;
}
    


