// =======================DIGITAL CLOCK===================

// Update the dashboard with the current system time

function updateClock() {
	const clock = document.getElementById("clock");

	if (clock) {
		clock.textContent = new Date().toLocaleTimeString();
	}
}

// Call the function
updateClock();

// Repeats the clock update every second (1000 milliseconds)
setInterval(updateClock, 1000);

// ============ROVER DATA=============
// Stores information about all six rovers

const rovers = [
	{
		id: "R-01",
		zone: "Library",
		status: "Online",
		battery: 92,
		temperature: 32,
		distance: 2.4,
	},
	{
		id: "R-02",
		zone: "Admin Block",
		status: "Online",
		battery: 85,
		temperature: 42,
		distance: 1,
	},
	{
		id: "R-03",
		zone: "Library",
		status: "Offline",
		battery: 10,
		temperature: 30,
		distance: 3.4,
	},
	{
		id: "R-04",
		zone: "R&D Block",
		status: "Offline",
		battery: 60,
		temperature: 33,
		distance: 4.4,
	},
	{
		id: "R-05",
		zone: "Hostel Gate",
		status: "Online",
		battery: 70,
		temperature: 37,
		distance: 5,
	},
	{
		id: "R-06",
		zone: "Food Court",
		status: "Online",
		battery: 67,
		temperature: 40,
		distance: 6,
	},
];

// Update the KPI Dashboard

function updateDashboard() {
	// #####################
	// Change online count
	// #####################
	const online = rovers.filter((rover) => rover.status === "Online").length;
	const onlineCount = document.getElementById("online-count");
	onlineCount.textContent = online + " / " + rovers.length;

	// #####################
	// Calculate average battery
	// #####################
	const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0);
	const averageBatteryValue = rovers.length ? totalBattery / rovers.length : 0;
	const averageBattery = document.getElementById("average-battery");
	averageBattery.textContent = Math.round(averageBatteryValue) + " %";

	// #####################
	// Calculate alert count
	// #####################
	const alertCount = rovers.reduce((count, rover) => {
		return (
			count + (rover.battery < 20 ? 1 : 0) + (rover.temperature > 35 ? 1 : 0)
		);
	}, 0);
	const alertElement = document.getElementById("alert-count");
	alertElement.textContent = alertCount;

	// #####################
	// Calculate total distance
	// #####################
	const totalDistance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
	const distanceElement = document.getElementById("distance");
	distanceElement.textContent = totalDistance.toFixed(1) + " km";
}

updateDashboard();

// #####################
// Render Fleet Data
// #####################

function renderFleet(rovers) {
	const fleetBody = document.getElementById("fleet-body");
	fleetBody.innerHTML = "";

	for (let rover of rovers) {
		const row = document.createElement("tr");
		row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery} %</td>
            <td>${rover.temperature} °C</td>
        `;
		fleetBody.appendChild(row);
	}
}

renderFleet(rovers);

// #####################
// Render Fleet Data
// #####################

document.getElementById("rover-search").addEventListener("input", function () {
	const searchText = this.value.toLowerCase();

	const filteredRovers = rovers.filter(function (rover) {
		return rover.id.toLowerCase().includes(searchText);
	});

	renderFleet(filteredRovers);
});
