// const prices: number[] = [29.99, 9.99, 15.99, 49.99];
// const withTax = prices.map(price => price + 1);
// console.log(withTax);

// const cheap = withTax.filter(price => price < 30);
// console.log(cheap)

// const first = prices.find(price => price > 20);
// console.log(first);

// const hasExpensive = prices.some(price => price > 40);
// console.log(hasExpensive)

// const allPositive = prices.every(price => price > 0);
// console.log(allPositive);


async function getUser(){
    return "Islam"
}

async function run(){

    const name = await getUser();
    console.log(`Приве, ${name}`)
}
run()