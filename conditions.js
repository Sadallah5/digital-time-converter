let flightCodes = ["RW101", "RW202", "RW303", "RW404"];
let fuelLevels = [3000, 1200, 4500, 800];
let flighttypes = ["Commercial", "Emergency", "Cargo", "commercial"];
let istransponderActive = [true, true, false, true];

let crearedRunways = ["Runway A", "Runway B"];
let stormAlertflights = ["RW404", "RW505"];

function authorizeLanding(flightCodes, fuelBurnedDuringHold, assignedRunway) {
    let index = flightCodes.indexO(flightCode);
    let remainingFuel = fuelLevels[index] - fuelBurnedDuringHold;
    let runawayIndex = clearedRunaways.indexOf(assignedRunaway);
    
    if (index === -1) {
        console.log("Altert: Unregistersd aircraft detected on radar.");
    }

    else if (istransponderActive[index] !== true){
        flightCodes.splice(index, 1);
        fuelLevels.splice(index, 1);
        flightTypes.splice(index, 1);
        
        istransponderActive.splice(index, 1);
        console.log("Seculity Hold: Transponder offline. Flight removed from landing queue.");
        


