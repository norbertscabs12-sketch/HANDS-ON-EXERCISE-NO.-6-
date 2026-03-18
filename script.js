let numbers = [];
let currentSort = "";

function insertNumber() {

    let input = document.getElementById("numberInput");
    let value = parseInt(input.value);

    if (value > 0) {

        numbers.push(value);
        
        // Show the hidden buttons when first number is inserted
        if (numbers.length === 1) {
            document.getElementById("clearItemsBtn").classList.remove("hidden");
            document.getElementById("getTotalBtn").classList.remove("hidden");
            document.getElementById("identifyHLBtn").classList.remove("hidden");
            document.getElementById("sortSelect").classList.remove("hidden");
        }
        
        // Automatically sort if a sort option is already selected
        if (currentSort) {
            sortNumbers(currentSort);
        } else {
            displayNumbers();
        }
    }

    input.value = "";
}

function displayNumbers() {

    let list = document.getElementById("numberList");
    list.innerHTML = "";

    numbers.forEach((num, index) => {

        let type = num % 2 === 0 ? "EVEN" : "ODD";
        let color = num % 2 === 0 ? "even" : "odd";

        let li = document.createElement("li");

        li.innerHTML = `
            ${num} <span class="${color}">${type}</span>
            <button onclick="removeNumber(${index})">Remove</button>
            <button onclick="editNumber(${index})">Edit</button>
        `;

        list.appendChild(li);

    });
}

function removeNumber(index) {

    numbers.splice(index, 1);
    
    // Hide buttons if no numbers remain
    if (numbers.length === 0) {
        document.getElementById("clearItemsBtn").classList.add("hidden");
        document.getElementById("getTotalBtn").classList.add("hidden");
        document.getElementById("identifyHLBtn").classList.add("hidden");
        document.getElementById("sortSelect").classList.add("hidden");
        document.getElementById("statsContainer").classList.add("hidden");
        currentSort = "";
        // Reset sort dropdown
        document.getElementById("sortSelect").selectedIndex = 0;
    }
    
    // Re-apply sort if needed
    if (currentSort) {
        sortNumbers(currentSort);
    } else {
        displayNumbers();
    }
}

function editNumber(index) {

    let newValue = prompt("Enter new value:");

    if (newValue > 0) {

        numbers[index] = parseInt(newValue);
        
        // Re-apply sort if needed
        if (currentSort) {
            sortNumbers(currentSort);
        } else {
            displayNumbers();
        }
    }
}

function getTotal() {

    if (numbers.length === 0) {
        document.getElementById("total").innerText = "0";
        return;
    }

    let total = numbers.reduce((a, b) => a + b, 0);

    document.getElementById("total").innerText = total;
    
    // Show stats container
    document.getElementById("statsContainer").classList.remove("hidden");
}

function identifyHL() {

    if (numbers.length === 0) {
        document.getElementById("highest").innerText = "";
        document.getElementById("lowest").innerText = "";
        return;
    }

    let highest = Math.max(...numbers);
    let lowest = Math.min(...numbers);

    document.getElementById("highest").innerText = highest;
    document.getElementById("lowest").innerText = lowest;
    
    // Show stats container
    document.getElementById("statsContainer").classList.remove("hidden");
}

function sortNumbers(type) {

    currentSort = type;

    if (type === "asc") {
        numbers.sort((a, b) => a - b);
    }

    if (type === "desc") {
        numbers.sort((a, b) => b - a);
    }

    displayNumbers();

}

function clearItems() {

    numbers = [];
    currentSort = "";
    displayNumbers();
    document.getElementById("total").innerText = "0";
    document.getElementById("highest").innerText = "";
    document.getElementById("lowest").innerText = "";
    
    // Hide buttons when items are cleared
    document.getElementById("clearItemsBtn").classList.add("hidden");
    document.getElementById("getTotalBtn").classList.add("hidden");
    document.getElementById("identifyHLBtn").classList.add("hidden");
    document.getElementById("sortSelect").classList.add("hidden");
    document.getElementById("statsContainer").classList.add("hidden");
    
    // Reset sort dropdown
    document.getElementById("sortSelect").selectedIndex = 0;

}

function clearEntry() {

    document.getElementById("numberInput").value = "";

}

