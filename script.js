// ================= DESTINATION DATA =================

const destinations = [
{
name: "Goa",
location: "Goa",
bestTime: "Nov - Feb",
attractions: "Baga Beach, Fort Aguada",
price: 5000,
image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Manali",
location: "Himachal Pradesh",
bestTime: "Oct - Jun",
attractions: "Solang Valley, Rohtang Pass",
price: 4000,
image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Jaipur",
location: "Rajasthan",
bestTime: "Oct - Mar",
attractions: "Amber Fort, Hawa Mahal",
price: 3500,
image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Kerala",
location: "Kerala",
bestTime: "Sep - Mar",
attractions: "Alleppey Backwaters",
price: 4500,
image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Ladakh",
location: "Ladakh",
bestTime: "May - Sep",
attractions: "Pangong Lake",
price: 5000,
image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Agra",
location: "Uttar Pradesh",
bestTime: "Oct - Mar",
attractions: "Taj Mahal, Agra Fort",
price: 3000,
image: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Darjeeling",
location: "West Bengal",
bestTime: "Mar - May",
attractions: "Tiger Hill",
price: 3500,
image: "https://images.unsplash.com/photo-1544008230-ac1e1fb4f4f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
},
{
name: "Andaman",
location: "Andaman & Nicobar",
bestTime: "Nov - Apr",
attractions: "Radhanagar Beach",
price: 6000,
image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
}
];

// ================= SELECT ELEMENTS =================

const grid = document.getElementById("destinationGrid");
const tableBody = document.getElementById("planTableBody");

const daysInput = document.getElementById("daysInput");
const personsInput = document.getElementById("personsInput");

const totalDestinations = document.getElementById("totalDestinations");
const totalDays = document.getElementById("totalDays");
const totalBudget = document.getElementById("totalBudget");

const darkToggle = document.getElementById("darkModeToggle");

// ================= CREATE DESTINATION CARDS =================

function loadDestinations(){

destinations.forEach((place,index)=>{

const card = document.createElement("div");
card.classList.add("destination-card");
card.style.animationDelay = `${index * 0.1}s`;

card.innerHTML = `

<img src="${place.image}" alt="${place.name}">

<div class="destination-content">

<h3>${place.name}</h3>

<p><b>Location:</b> ${place.location}</p>

<p><b>Best Time:</b> ${place.bestTime}</p>

<p><b>Nearby:</b> ${place.attractions}</p>

<p><b>Cost/Day:</b> ₹${place.price}</p>

<button class="add-btn" onclick="addToPlan(${index})">
Add to Travel Plan
</button>

</div>
`;

grid.appendChild(card);

});

}

loadDestinations();

// ================= ADD TO PLAN =================

let planList = [];

function addToPlan(index){

const days = parseInt(daysInput.value);
const persons = parseInt(personsInput.value);

if(!days || !persons){

alert("Please enter number of days and persons");

return;

}

const place = destinations[index];

const cost = place.price * days * persons;

const trip = {
name: place.name,
days: days,
persons: persons,
cost: cost
};

planList.push(trip);

updateTable();
updateSummary();

}

// ================= UPDATE TABLE =================

function updateTable(){

tableBody.innerHTML = "";

planList.forEach((trip,index)=>{

const row = document.createElement("tr");

row.innerHTML = `

<td>${trip.name}</td>
<td>${trip.days}</td>
<td>${trip.persons}</td>
<td>₹${trip.cost}</td>

<td>
<button class="remove-btn" onclick="removeTrip(${index})">
Remove
</button>
</td>

`;

tableBody.appendChild(row);

});

}

// ================= REMOVE TRIP =================

function removeTrip(index){

planList.splice(index,1);

updateTable();
updateSummary();

}

// ================= UPDATE SUMMARY =================

function updateSummary(){

let destinationCount = planList.length;

let dayTotal = 0;

let budgetTotal = 0;

planList.forEach(trip=>{

dayTotal += trip.days;

budgetTotal += trip.cost;

});

totalDestinations.textContent = destinationCount;

totalDays.textContent = dayTotal;

totalBudget.textContent = "₹" + budgetTotal;

}

// ================= DARK MODE =================

darkToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});
/* NAVBAR TOGGLE */

const navToggle = document.getElementById("navToggle");
const navList = document.querySelector(".nav__list");

navToggle.addEventListener("click", () => {
  navList.classList.toggle("active");
});


/* DARK MODE */

const darkBtn = document.getElementById("darkModeToggle");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
}); 
// ================= TYPEWRITER ANIMATION =================

const words = [
"Explore Goa...",
"Explore Kerala...",
"Explore Manali...",
"Explore India with TripNest..."
];

let wordIndex = 0;
let letterIndex = 0;

const typewriter = document.getElementById("typewriter");

function typeEffect(){

if(letterIndex < words[wordIndex].length){

typewriter.textContent += words[wordIndex].charAt(letterIndex);

letterIndex++;

setTimeout(typeEffect,100);

}else{

setTimeout(eraseEffect,1500);

}

}

function eraseEffect(){

if(letterIndex > 0){

typewriter.textContent = words[wordIndex].substring(0,letterIndex-1);

letterIndex--;

setTimeout(eraseEffect,50);

}else{

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;

}

setTimeout(typeEffect,200);

}

}

typeEffect();