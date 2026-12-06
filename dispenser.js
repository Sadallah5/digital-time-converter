
function dispenseCash(amount) {
    const notes = [5000, 2000, 1000, 500];

    for (let i = 0; i < notes.length; i++) {
        let count = Math.floor(amount / notes[i]);

        if (count > 0) {
            console.log(`${notes[i]} RWF x ${count}`);
        }

        amount = amount % notes[i];
    }
}

dispenseCash(18500);
