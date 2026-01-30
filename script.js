/**
 * THANDO'S DAILY GRIND - MASTER SCRIPT
 * This file handles all interactive elements across the 5-page site.
 */

// 1. FUNCTION: Update Live Open/Closed Status
// This runs on the Home Page (index.html) to show real-time availability.
function updateStatus() {
    const badge = document.getElementById('status-badge');
    if (!badge) return; // Only runs if the element exists on the page

    const now = new Date();
    const hour = now.getHours();
    
    // Business Hours: 08:00 AM to 07:00 PM (19:00)
    if (hour >= 8 && hour < 19) {
        badge.innerHTML = "🟢 Open Now at Calle de Ferlandina!";
        badge.style.background = "#28a745";
        badge.style.color = "white";
        badge.style.padding = "10px 20px";
        badge.style.borderRadius = "20px";
        badge.style.display = "inline-block";
        badge.style.marginBottom = "15px";
    } else {
        badge.innerHTML = "🔴 Currently Closed - Opens at 08:00 AM";
        badge.style.background = "#dc3545";
        badge.style.color = "white";
        badge.style.padding = "10px 20px";
        badge.style.borderRadius = "20px";
        badge.style.display = "inline-block";
        badge.style.marginBottom = "15px";
    }
}

// 2. FUNCTION: Loyalty Rewards Calculator
// Demonstrates mathematical operations and DOM manipulation (AC 4.2).
function calculateRewards() {
    const coffeeInput = document.getElementById('coffeeInput');
    const resultDiv = document.getElementById('rewardResult');
    
    if (!coffeeInput || !resultDiv) return;

    const coffees = parseInt(coffeeInput.value);

    // Validation: Check if input is a positive number
    if (isNaN(coffees) || coffees <= 0) {
        resultDiv.innerHTML = "Please enter a valid number of coffees!";
        resultDiv.style.color = "#dc3545";
        return;
    }

    // Calculation Logic: 10 points per coffee, 1 free pastry for every 3 coffees
    const points = coffees * 10;
    const freePastries = Math.floor(coffees / 3);

    resultDiv.style.color = "#6f4e37"; // Reset color to brand brown

    if (coffees >= 5) {
        resultDiv.innerHTML = `Nice! That's ${points} points and ${freePastries} free Cinnamon Squares earned this week! 🇿🇦`;
    } else {
        resultDiv.innerHTML = `You've earned ${points} points. Keep grinding to unlock free pastries!`;
    }
}

// 3. FUNCTION: Menu Tab Switching
// Allows users to toggle between Coffee and Treats on the Menu page.
function openTab(evt, categoryName) {
    let i, tabcontent, tablinks;
    
    // Hide all tab content
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Remove the "active" class from all buttons
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Show the current tab and add an "active" class to the button that opened it
    document.getElementById(categoryName).style.display = "block";
    evt.currentTarget.className += " active";
}

// INITIALIZE: Run functions when the page loads
window.onload = function() {
    updateStatus();
};