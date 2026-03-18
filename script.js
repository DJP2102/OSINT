async function startScan() {
    const target = document.getElementById("target").value;
    const output = document.getElementById("output");
    const status = document.querySelector(".status");

    if (!target) {
        alert("Please enter a target!");
        return;
    }

    // Reset UI
    output.innerHTML = "";
    status.textContent = "● Scanning...";
    status.style.color = "orange";

    log("[INFO] Initializing OSINT Scan...");
    log(`[TARGET] ${target}`);

    // Module selection
    const modules = {
        whois: document.getElementById("whois").checked,
        dns: document.getElementById("dns").checked,
        ip: document.getElementById("ip").checked,
        dorks: document.getElementById("dork").checked,
        username: document.getElementById("username").checked,
        phone: document.getElementById("phone").checked
    };

    // Run selected modules one by one
    for (let key in modules) {
        if (modules[key]) {
            await callAPI(key, target);
        }
    }

    log("[INFO] Scan Completed Successfully ✅");

    status.textContent = "● Completed";
    status.style.color = "green";
}


// API CALL FUNCTION
async function callAPI(endpoint, target) {
    log(`[SCAN] Running ${endpoint.toUpperCase()}...`);

    try {
        const res = await fetch(`http://localhost:5000/api/${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ target })
        });

        const data = await res.json();

        log(`[RESULT] ${endpoint.toUpperCase()}:`);
        log(JSON.stringify(data, null, 2));

    } catch (error) {
        log(`[ERROR] ${endpoint.toUpperCase()} failed`);
    }
}


// LOG FUNCTION (TERMINAL STYLE OUTPUT)
function log(message) {
    const output = document.getElementById("output");

    const line = document.createElement("p");
    line.textContent = message;

    output.appendChild(line);

    // Auto scroll to bottom
    output.scrollTop = output.scrollHeight;
}