const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "data.json");

function loadData() {
    if (!fs.existsSync(dataFile)) {
        const initialData = { users: [], expenses: [] };
        fs.writeFileSync(dataFile, JSON.stringify(initialData, null, 2));
        return initialData;
    }

    try {
        return JSON.parse(fs.readFileSync(dataFile, "utf8"));
    } catch (error) {
        console.error("Could not read data.json:", error);
        return { users: [], expenses: [] };
    }
}

function saveData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

const data = loadData();

module.exports = { data, saveData };
