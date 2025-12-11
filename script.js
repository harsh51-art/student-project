// Global variables to quickly access form elements
const rollNoField = document.getElementById('rollNo');
const fullNameField = document.getElementById('fullName');
const classField = document.getElementById('class');
const birthDateField = document.getElementById('birthDate');
const addressField = document.getElementById('address');
const enrollmentDateField = document.getElementById('enrollmentDate');

const saveBtn = document.getElementById('saveBtn');
const updateBtn = document.getElementById('updateBtn');
const resetBtn = document.getElementById('resetBtn');

// Helper function to manage state of all fields except RollNo
function toggleDataFields(isDisabled) {
    fullNameField.disabled = isDisabled;
    classField.disabled = isDisabled;
    birthDateField.disabled = isDisabled;
    addressField.disabled = isDisabled;
    enrollmentDateField.disabled = isDisabled;
}

// Function to set the initial/reset state (Step 1 & Reset)
function changeState() {
    // Clear all fields
    rollNoField.value = "";
    fullNameField.value = "";
    classField.value = "";
    birthDateField.value = "";
    addressField.value = "";
    enrollmentDateField.value = "";

    // Enable only Primary Key field
    rollNoField.disabled = false;
    rollNoField.focus();

    // Disable all other data fields
    toggleDataFields(true);

    // Disable all control buttons
    saveBtn.disabled = true;
    updateBtn.disabled = true;
    resetBtn.disabled = true;
}

// Validation function (Checks for empty fields)
function validateData() {
    if (rollNoField.value === "") {
        alert("Roll No. is mandatory!");
        return false;
    }
    // Check if other fields are empty (Only when enabled)
    if (fullNameField.disabled === false && (fullNameField.value === "" || classField.value === "" || addressField.value === "")) {
         alert("All data fields must be filled!");
         return false;
    }
    return true;
}

// Function to enable fields/buttons for SAVE mode (Step 3 - Point 1)
function enableSaveMode() {
    rollNoField.disabled = true;
    toggleDataFields(false);
    saveBtn.disabled = false;
    updateBtn.disabled = true;
    resetBtn.disabled = false;
    fullNameField.focus(); // Move cursor to the next field
}

// Function to enable fields/buttons for UPDATE mode (Step 3 - Point 2)
function enableUpdateMode() {
    rollNoField.disabled = true; // PK remains disabled
    toggleDataFields(false);
    saveBtn.disabled = true;
    updateBtn.disabled = false;
    resetBtn.disabled = false;
    fullNameField.focus(); // Move cursor to the next field
}

// Function to fill form data when record is found
function fillFormData(record) {
    const data = JSON.parse(record);
    fullNameField.value = data.fullName;
    classField.value = data.class;
    birthDateField.value = data.birthDate;
    addressField.value = data.address;
    enrollmentDateField.value = data.enrollmentDate;
}

// Function to check if Roll No. exists (Step 2)
function getRollNo() {
    if (rollNoField.value === "") {
        return; // Do nothing if rollNo is empty
    }
    
    // Check localStorage (JSONPowerDB imitation)
    const rollNo = rollNoField.value;
    const record = localStorage.getItem(rollNo);
    
    if (record === null) {
        // Situation A: Primary Key Does NOT Exist -> Go to Save Mode
        alert("Roll No. NOT found! Proceed to enter new data.");
        enableSaveMode();
    } else {
        // Situation B: Primary Key IS Present -> Go to Update Mode
        alert("Roll No. found! Data displayed for update.");
        fillFormData(record);
        enableUpdateMode();
    }
}

// Function to collect data into a JSON object
function getFormDataAsJson() {
    return {
        rollNo: rollNoField.value,
        fullName: fullNameField.value,
        class: classField.value,
        birthDate: birthDateField.value,
        address: addressField.value,
        enrollmentDate: enrollmentDateField.value
    };
}

// SAVE Data function (Step 3 - Point 1 complete)
function saveData() {
    if (!validateData()) {
        return; // Stop if validation fails
    }
    
    const rollNo = rollNoField.value;
    const dataObject = getFormDataAsJson();
    
    // Store data in localStorage
    localStorage.setItem(rollNo, JSON.stringify(dataObject));
    alert("Data successfully SAVED into STUDENT-TABLE!");
    
    // Go to Step 2 (Reset state)
    changeState();
}

// UPDATE Data function (Step 3 - Point 2 complete)
function updateData() {
    if (!validateData()) {
        return; // Stop if validation fails
    }
    
    const rollNo = rollNoField.value;
    const dataObject = getFormDataAsJson();

    // Overwrite data in localStorage
    localStorage.setItem(rollNo, JSON.stringify(dataObject));
    alert("Data successfully UPDATED in STUDENT-TABLE!");
    
    // Go to Step 2 (Reset state)
    changeState();
}

// RESET Form function (Step 3 - Point 3)
function resetForm() {
    const confirmReset = confirm("Are you sure you want to reset the form? All unsaved data will be lost.");
    if (confirmReset) {
        changeState();
        alert("Form has been reset.");
    }
}

// When page loads, call changeState to set initial view
window.onload = changeState;