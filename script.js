function updateclock() {
	const clock = document.getElementById("clock");

	if (clock) {
		clock.innerHTML = new Date().toLocaleTimeString();
	}
}

updateclock();
setInterval(updateclock, 1000);

//==========Rover Data============//

const rovers = [
	{
		id: "R-01",
		zone: "Library",
		status: "offline",
		battery: 78,
		temparature: 32,
		distance: (2, 3),
	},

	{
		id: "R-01",
		zone: "Library",
		status: "online",
		battery: 78,
		temparature: 32,
		distance: (2, 3),
	},

	{
		id: "R-01",
		zone: "Library",
		status: "online",
		battery: 78,
		temparature: 32,
		distance: (2, 3),
	},

	{
		id: "R-01",
		zone: "Library",
		status: "offline",
		battery: 78,
		temparature: 32,
		distance: (2, 3),
	},

	{
		id: "R-01",
		zone: "Library",
		status: "online",
		battery: 78,
		temparature: 32,
		distance: (2, 3),
	},

	{
		id: "R-01",
		zone: "Library",
		status: "offline",
		battery: 78,
		temparature: 32,
		distance: (2, 3),
	},
];

//updating the KPI Dashboard

//online-count
function updateDashboard() {
	const online = rovers.filter((rover) => rover.status === "online").length;
	const onlineCount = document.getElementById("online-count");
	onlineCount.textContent = online + "/" + rovers.length;
}

//battery

const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0);
const average = totalBattery / rovers.length;
const averageBattery = document.getElementById("average-battery");
averageBattery.textContent = Math.round(average) + "%";

//alert count
const alertCount = rovers.reduce((count, rover) => {
	return (
		count + (rover.battery < 20 ? 1 : 0) + (rover.temparature > 35 ? 1 : 0)
	);
}, 0);

const alertElement = document.getElementById("alert-count");
alertElement.textContent = alertCount;

//distance
const totalDistance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
const averageDistance = rovers.length ? totalDistance / rovers.length : 0;
const averageDistanceElement = document.getElementById("distance");
averageDistanceElement.textContent = Math.round(averageDistance) + " kms";

updateDashboard();
