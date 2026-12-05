
const API = "http://localhost:9090/api/maintenance-requests";

const form = document.getElementById("requestForm");

// Display message
function showMessage(message, success = true) {
    const msg = document.getElementById("message");
    msg.innerText = message;
    msg.style.color = success ? "green" : "red";
}

// Reset form
function resetForm() {
    form.reset();
    document.getElementById("requestId").value = "";
    document.getElementById("submitBtn").innerText = "Add Request";
}

// POST - Add request and PUT - Update request
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("requestId").value;

    const request = {
        consumerName: document.getElementById("consumerName").value,
        consumerNumber: document.getElementById("consumerNumber").value,
        issueType: document.getElementById("issueType").value,
        issueDescription: document.getElementById("issueDescription").value,
        serviceArea: document.getElementById("serviceArea").value,
        requestStatus: document.getElementById("requestStatus").value,
        submittedDate: document.getElementById("submittedDate").value
    };

    try {

        const response = await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        showMessage(id ? "Request updated successfully!" : "Request added successfully!");

        resetForm();
        getAllRequests();

    } catch (error) {
        showMessage("Error: " + error.message, false);
    }

});

// GET - Get all requests
async function getAllRequests() {

    try {

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to fetch requests");
        }

        const data = await response.json();

        displayRequests(data);

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Display records in table
function displayRequests(requests) {

    const table = document.getElementById("requestTable");

    table.innerHTML = "";

    if (requests.length === 0) {
        table.innerHTML = `<tr><td colspan="9">No requests found</td></tr>`;
        return;
    }

    requests.forEach(request => {

        const row = document.createElement("tr");

        const values = [
            request.requestId,
            request.consumerName,
            request.consumerNumber,
            request.issueType,
            request.issueDescription,
            request.serviceArea,
            request.requestStatus,
            request.submittedDate
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value ?? "";
            row.appendChild(td);
        });

        const action = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editRequest(request);

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteRequest(request.requestId);

        action.appendChild(editBtn);
        action.appendChild(deleteBtn);

        row.appendChild(action);

        table.appendChild(row);

    });
}

// GET by ID
async function getRequestById() {

    const id = document.getElementById("searchId").value;

    if (!id) {
        showMessage("Please enter Request ID", false);
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Request ID not found");
        }

        const data = await response.json();

        displayRequests([data]);

        showMessage("Request found successfully!");

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Fill form for update
function editRequest(request) {

    document.getElementById("requestId").value = request.requestId;
    document.getElementById("consumerName").value = request.consumerName;
    document.getElementById("consumerNumber").value = request.consumerNumber;
    document.getElementById("issueType").value = request.issueType;
    document.getElementById("issueDescription").value = request.issueDescription;
    document.getElementById("serviceArea").value = request.serviceArea;
    document.getElementById("requestStatus").value = request.requestStatus;
    document.getElementById("submittedDate").value = request.submittedDate;

    document.getElementById("submitBtn").innerText = "Update Request";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// DELETE - Delete request
async function deleteRequest(id) {

    if (!confirm("Are you sure you want to delete this request?")) {
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete request");
        }

        showMessage("Request deleted successfully!");

        getAllRequests();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Load all requests when page opens
getAllRequests();
