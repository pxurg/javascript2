//1-mashq

let yosh = prompt("Yoshingizni kiriting:");

if (yosh >= 18) {
    console.log("Siz voyaga yetgansiz");
} else {
    console.log("Siz voyaga yetmagansiz");
}

//2-mashq

let son = prompt("Son kiriting:");

if (son > 0) {
    console.log("Musbat son");
} else if (son < 0) {
    console.log("Manfiy son");
} else {
    console.log("Nol");
}

//3-mashq
let i = 1;
for (; i <= 10; i++) {
    console.log(i);
}

//4-mashq

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//5-mashq

let n = prompt("n sonini kiriting:");
let yigindi = 0;

for (let i = 1; i <= n; i++) {
    yigindi += i;
}
console.log("Yig'indi: " + yigindi);

//6-mashq

let kun = parseInt(prompt("1 dan 7 gacha son kiriting:"));

switch (kun) {
    case 1: console.log("Dushanba"); break;
    case 2: console.log("Seshanba"); break;
    case 3: console.log("Chorshanba"); break;
    case 4: console.log("Payshanba"); break;
    case 5: console.log("Juma"); break;
    case 6: console.log("Shanba"); break;
    case 7: console.log("Yakshanba"); break;
    default: console.log("Bunday hafta kuni yo'q");
}

//7-mashq

let oy = parseInt(prompt("Oy raqamini kiriting (1-12):"));

switch (oy) {
    case 12:
    case 1:
    case 2:
        console.log("Qish");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Bahor");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Yoz");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Kuz");
        break;
    default:
        console.log("Xato! 1 dan 12 gacha son kiriting.");
}
