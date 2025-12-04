const path = "./day-1/input.txt";
const file = Bun.file(path);
const text = await file.text().then((res) => {
    dayOne(res);
});

const mockData = "L50\nR100\nR49";

function dayOne(input) {
    let dial = 50;
    const zeroesArray = input.split("\n").filter((currentCommand) => {
        const amount = parseInt(currentCommand.slice(1));
        dial = currentCommand.startsWith("L") ? dial - amount : dial + amount;
        while (dial > 99) {
        dial = dial - 100
        }
        while (dial < 0) {
        dial = dial + 100;
        }
        if (dial === 0) {
        return dial.toString();
        }
        return null;
    })
    console.log(zeroesArray.length);
}
  