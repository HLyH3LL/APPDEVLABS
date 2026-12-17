import { daysLeft } from "./careUtils.js";

const plant = {
    name: "Rose",
    daysSinceWater: 3,
    every: 7
};

console.log(
    `${plant.name} needs water in ${daysLeft(plant)} days.`
);


const plants = [
    { name: "Rose", daysSinceWater: 3, every: 4 },
    { name: "Sunflower", daysSinceWater: 5, every: 5 },
    { name: "Cactus", daysSinceWater: 10, every: 14 },
    { name: "Tulip", daysSinceWater: 2, every: 3 }
];

const mostUrgent = plants.reduce((soonest, plant) => {
    return daysLeft(plant) < daysLeft(soonest)
        ? plant
        : soonest;
});

console.log("\n--- CHALLENGE TASK ---");
console.log("Plant that needs water the soonest:");
console.log("Name:", mostUrgent.name);
console.log("Days remaining:", daysLeft(mostUrgent));
