let eggs = true;   
let milk = 1;


function ifGoToShop() {
    let bottlesOfMilk = milk;

    if (eggs === true) {
        bottlesOfMilk = 6;
    } else {
        bottlesOfMilk = 1;
    }

    console.log("IF/ELSE resultaat:");
    console.log("Eggs:", eggs);
    console.log("Bottles of milk:", bottlesOfMilk);
}


function switchGoToShop() {
    let bottlesOfMilk = milk;

    switch (eggs) {
        case true:
            bottlesOfMilk = 6;
            break;
        case false:
            bottlesOfMilk = 1;
            break;
        default:
            bottlesOfMilk = 1;
    }

    console.log("SWITCH resultaat:");
    console.log("Eggs:", eggs);
    console.log("Bottles of milk:", bottlesOfMilk);
}


ifGoToShop();
switchGoToShop();
