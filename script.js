//step 1
let features = ["multiplayer", "story mode"];
let costs = [5000, 1500];
let bugs = [50, 15];

for (var i = bugs.length - 1; i >= 0; i--) {
    if (bugs[i] > 30) {
       features.splice(i, 1);
       costs.splice(i, 1);
       bugs.splice(i, 1);
    }
}

console.log("Features after QA:", features);

// step 2
let studioName;
let gameName;
let budget;
let months;

// 1
while (true) {
  studioName = prompt("Введіть назву вашої студії:");
  
  if (studioName === null || studioName.trim() === "" || !isNaN(studioName)) {
    alert(`некоректна назва`);
  } 
  
  else {
    studioName = studioName.trim();
    break; 
  }
}

// 2
while (true) {
  gameName = prompt("Введіть назву гри");
  
  if (gameName === null || gameName.trim() === "" || !isNaN(gameName)) {
    alert("некоректна назва");
  } 
  
  else {
    gameName = gameName.trim();
    break; 
  }
}


// 3
while (true) {
  let budgetInput = prompt("Введіть суму стартового бюджету:");
  
  if (budgetInput === null) {
    alert("некоректний бюджет");
    continue;
  }
  
  budget = Number(budgetInput.trim());
  
  if (isNaN(budget) || budgetInput.trim() === "" || budget <= 0) {
    alert("некоректний бюджет");
  } 
  
  else {
    break; 
  }
}

// 4
while (true) {
  let monthsInput = prompt("Скільки місяців триватиме створення гри?");
  
  if (monthsInput === null) {
    alert("не коректний термін");
    continue;
  }
  
  months = Number(monthsInput.trim());
  
  if (isNaN(months) || monthsInput.trim() === "" || months <= 0 || !Number.isInteger(months)) {
    alert("не коректний термін");
  } 
  
  else {
    break; 
  }
}


//step 3
let edition = "";

while (edition !== "standard" && edition !== "deluxe") {
    let input = prompt("Choose edition (standard or deluxe):");
    if (input) edition = input.toLowerCase().trim();
}

if (edition === "deluxe") {
    features.push("VR Mode", "Artbook DLC");
    costs.push(4000, 1000);
    bugs.push(15, 2);
}

console.log("Features after Stage 3:", features);

// step 4
let featureToDel = prompt(`виберіть фічу для видалення з цих: ${features}`) 
if (!isNaN(featureToDel) === true || featureToDel == "" || featureToDel.trim() == "") {
    alert(`нема такої фічі`);
    featureToDel = prompt(`виберіть фічу для видалення з цих: ${features}`);
}

for (i = 0; i < features.length; i++) {
    if (featureToDel == features[i]) {
        features.splice(i, 1, "");
        break;
    }

    else {
        continue;
    }
}

alert(`фічу видалено оновлений список фіч: ${features}`);

// step 5
let featureCosts = costs;
let featureBugs = bugs;
let monthsCount = months;
let gameTitle = gameName;

// 1
let totalCost = 0;
for (let i = 0; i < featureCosts.length; i = i + 1) {
  totalCost = totalCost + featureCosts[i];
}

// 2
if (monthsCount > 12) {
  totalCost = totalCost * 1.15; 
} else if (monthsCount < 6) {
  totalCost = totalCost * 0.9;  
}

// 3
if (budget >= totalCost) {
  let message = "Гра " + gameTitle + " вийшла у Steam!\n";
  message = message + "Залишок: $" + (budget - totalCost) + "\n\nФічі:\n";

  for (let i = 0; i < features.length; i = i + 1) {
    message = message + "- " + features[i] + ": $" + featureCosts[i] + " (Баги: " + featureBugs[i] + ")\n";
  }

  alert(message);
} else {
  let debt = totalCost - budget;
  alert("Студія банкрут! Борг: $" + debt);
}