const mythicalCreatures = [
	{ name: "Dragon", type: "Fire", lastSeen: "Volcano Valley" },
	{ name: "Mermaid", type: "Water", lastSeen: "Coral Caves" },
	{ name: "Unicorn", type: "Land", lastSeen: "Enchanted Forest" },
	{ name: "Griffin", type: "Air", lastSeen: "Highwind Mountains" },
	{ name: "Kraken", type: "Water", lastSeen: "Abyssal Depths" }
];

// Find the first Water-type creature
const firstWaterCreature = mythicalCreatures.find(function (creature) {
	return creature.type === "Water";
});
console.log(firstWaterCreature.name);

// Find the index of the Griffin
const griffinIndex = mythicalCreatures.findIndex(function (creature) {
	return creature.name === "Griffin";
});
console.log(griffinIndex);

// Find the first creature last seen in the Enchanted Forest
const enchantedForestCreature = mythicalCreatures.find(function (creature) {
	return creature.lastSeen === "Enchanted Forest";
});
console.log(enchantedForestCreature.name);