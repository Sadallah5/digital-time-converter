
function countEntries(entries) {

    let uniqueEntries = [];
    let counts = [];

    for (let i = 0; i < entries.length; i++) {

        let index = uniqueEntries.indexOf(entries[i]);

        if (index === -1) {
            uniqueEntries.push(entries[i]);
            counts.push(1);
        } else {
            counts[index]++;
        }
    }

    for (let i = 0; i < uniqueEntries.length; i++) {
        console.log(`${uniqueEntries[i]} -> ${counts[i]}`);
    }
}

countEntries(["Kigali", "Huye", "Kigali", "Musanze", "Huye", "Kigali", "Rubavu"]);
