
function numberPyramid(height) {

    for (let i = 1; i <= height; i++) {

        let row = "";

        // Add spaces
        for (let j = 1; j <= height - i; j++) {
            row += " ";
        }

        // Increasing numbers
        for (let j = 1; j <= i; j++) {
            row += j;
        }

        // Decreasing numbers
        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }

        console.log(row);
    }
}

numberPyramid(5);
