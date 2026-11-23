let items = ["Laptop", "Mouse", "Keybaord"];
let unitPrices = [500000, 150000, 25000];
let quantities = [1, 2, 1];

function runCheckout(itemToReplace, newItem, newPrice, newQty, discountPercent, taxPercent) {
    let position = items.indexOf(itemToReplace);

    if (position === -1) {
        console.log("Item not found!");
        return;
    }

    items.splice(position, 1, newItem);
    unitPrices.splice(position, 1, newPrice);
    quantities.splice(position, 1, newQty);

    let lineTotals = [
        unitPrices[0] * quantities[0],
        unitPrices[1] * quantities[1],
        unitPrices[2] * quantities[2]
    ];
    let subtotal = lineTotals[0] + lineTotals[1] + lineTotals[2];

    let discountAmount = subtotal * (discountPercent / 100);
    let discountedTotal = subtotal - discountAmount;
    let taxAmount = discountedTotal * (taxPercent / 100);
    let finalTotal = Math.round(discountedTotal + taxAmount);
    let featuredItems = items.slice(0, 2).join(" & ");

    console.log("Featured items:", featuredItems);
    console.log("subtotal:", subtotal);
    console.log("discount amount:", discountAmount);
    console.log("Tax amount:", taxAmount);
    console.log("Finaltotal:", finalTotal);
}

runCheckout("Mouse", "Headphones", 4000, 1, 10, 18);