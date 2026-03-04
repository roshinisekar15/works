const form = document.getElementById("registrationForm");
const tableBody = document.getElementById("tableBody");
const successMessage = document.getElementById("successMessage");
const countDisplay = document.getElementById("participantCount");

let participantCount = 0;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const dob = document.getElementById("dob");
    const gender = document.getElementById("gender");
    const college = document.getElementById("college");
    const event = document.getElementById("event");
    const mode = document.getElementById("mode");
    const confirm = document.getElementById("confirm");

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    function validate(field, condition) {
        if (!condition) {
            field.classList.add("invalid");
            field.classList.remove("valid");
            isValid = false;
        } else {
            field.classList.remove("invalid");
            field.classList.add("valid");
        }
    }

    validate(name, name.value.trim() !== "");
    validate(email, emailPattern.test(email.value));
    validate(phone, phone.value.length === 10);
    validate(dob, dob.value !== "");
    validate(gender, gender.value !== "");
    validate(college, college.value.trim() !== "");
    validate(event, event.value !== "");
    validate(mode, mode.value !== "");

    if (!confirm.checked) {
        alert("Please confirm your details.");
        isValid = false;
    }

    // ✅ UPDATED IF BLOCK WITH DELETE BUTTON + COUNT
    if (isValid) {

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${name.value}</td>
            <td>${email.value}</td>
            <td>${phone.value}</td>
            <td>${event.value}</td>
            <td>${mode.value}</td>
            <td><button class="deleteBtn">Delete</button></td>
        `;

        tableBody.appendChild(newRow);

        // Increase count
        participantCount++;
        countDisplay.innerText = participantCount;

        // Delete button
        const deleteBtn = newRow.querySelector(".deleteBtn");

        deleteBtn.addEventListener("click", function() {
            newRow.remove();
            participantCount--;
            countDisplay.innerText = participantCount;
        });

        // Show success message
        successMessage.style.display = "block";
        setTimeout(() => {
            successMessage.style.display = "none";
        }, 3000);

        form.reset();

        document.querySelectorAll("input, select").forEach(el => {
            el.classList.remove("valid");
        });
    }
});