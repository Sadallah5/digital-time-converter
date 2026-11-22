let attendees = ["John", "Sarah", "Peter", "Mary"];
let ticketPrices = [100, 150, 120, 200];
let drinkVouchers = [0, 0, 0, 0];

function upgradeSeating(vipName, vipPrice, targetPerson) {
  let position = attendees.indexOf(targetPerson);

  if (position !== -1) {
    attendees.splice(position + 1, 0, vipName);
    ticketPrices.splice(position + 1, 0, vipPrice);
    drinkVouchers.splice(position + 1, 0, 3);

    ticketPrices[position] *= 0.85;
    drinkVouchers[0] += drinkVouchers[position];
    drinkVouchers[position] = 0;
  }

  let frontRow = attendees.slice(0, 3);
  console.log("Front row:", frontRow);
  console.log("Updated ticket price:", ticketPrices[position]);
  console.log("Total vouchers for first person:", drinkVouchers[0]);
}

upgradeSeating("VIP Alex", 500, "Peter");

     
