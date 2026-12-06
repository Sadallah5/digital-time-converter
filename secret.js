
function findPairs(numbers, target) {
    for (let i = 0; i < numbers.length; i++) {

        for (let j = i + 1; j < numbers.length; j++) {

            if (numbers[i] + numbers[j] === target) {
                console.log(`${numbers[i]} + ${numbers[j]} = ${target}`);
            }

        }
    }
}

findPairs([4, 7, 2, 9, 5, 8, 3], 11);
