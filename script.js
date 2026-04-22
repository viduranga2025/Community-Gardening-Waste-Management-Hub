// Advanced State Configuration
const gardenData = {
    compostPercent: 72,
    moisture: 45.5,
    temp: 52.8,
    daysRemaining: 10
};

// 1. Initial Dashboard Animation
function initDashboard() {
    const circle = document.getElementById('compostCircle');
    const text = document.getElementById('compostPercent');
    
    // Animate progress circle
    setTimeout(() => {
        circle.style.strokeDasharray = `${gardenData.compostPercent}, 100`;
        text.textContent = gardenData.compostPercent + "%";
        document.getElementById('timeRemaining').innerText = `Cycle Status: ${gardenData.daysRemaining} Days Remaining`;
    }, 600);

    startLiveSensors();
}

// 2. Live Sensor Simulation Logic
function startLiveSensors() {
    setInterval(() => {
        // Simulate minor fluctuations
        gardenData.moisture += (Math.random() * 1.5 - 0.7);
        gardenData.temp += (Math.random() * 0.4 - 0.2);

        // Update UI
        document.getElementById('moistureVal').innerText = Math.round(gardenData.moisture);
        document.getElementById('tempVal').innerText = gardenData.temp.toFixed(1);
    }, 4000);
}

// 3. Map Interaction
document.querySelectorAll('.plot').forEach(plot => {
    plot.addEventListener('click', function() {
        const title = this.getAttribute('title');
        const plotId = this.innerText;
        alert(`UrbanGreen Intelligence:\nPlot: ${plotId}\nStatus: ${title}`);
    });
});

// Start the system
window.onload = initDashboard;