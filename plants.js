
const plants = [
    {
        name: "Rose",
        daysSinceWater: 3,
        every: 4
    },
    {
        name: "Sunflower",
        daysSinceWater: 5,
        every: 5
    },
    {
        name: "Cactus",
        daysSinceWater: 10,
        every: 14
    }
];

// Destructuring
const { name, daysSinceWater } = plants[0];

console.log("First plant:", name);
console.log("Days since watering:", daysSinceWater);

// Spread operator: adding a fourth plant
const newPlant = {
    name: "Tulip",
    daysSinceWater: 2,
    every: 3
};

const updatedPlants = [...plants, newPlant];

// MAP: Get all plant names
const names = updatedPlants.map((p) => p.name);

// FILTER: Find thirsty plants
const thirsty = updatedPlants.filter(
    (p) => p.daysSinceWater >= p.every - 1
);

// REDUCE: Calculate total days since watering
const total = updatedPlants.reduce(
    (sum, p) => sum + p.daysSinceWater,
    0
);

console.log("Plant names:", names);
console.log("Thirsty plants:", thirsty);
console.log("Total days:", total);
