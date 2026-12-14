
const phones = [
    {
        name: "POCO X6 Pro 5G",
        year: 2024,
        ram: [8, 12, 16],
        rom: [256, 512],
        processor: "Dimensity 8300 Ultra",
        dpi: 480,
        fire: 52,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "Redmi Note 13 Pro 5G",
        year: 2024,
        ram: [8, 12],
        rom: [128, 256],
        processor: "Snapdragon 7s Gen 2",
        dpi: 450,
        fire: 50,
        sens: [190, 185, 180, 170, 90, 120]
    },
    {
        name: "Redmi Note 13 Pro+ 5G",
        year: 2024,
        ram: [8, 12],
        rom: [256, 512],
        processor: "Dimensity 7200 Ultra",
        dpi: 480,
        fire: 52,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "Samsung Galaxy S24 Ultra",
        year: 2024,
        ram: [12],
        rom: [256, 512, 1024],
        processor: "Snapdragon 8 Gen 3",
        dpi: 480,
        fire: 48,
        sens: [185, 180, 175, 170, 90, 110]
    },
    {
        name: "Samsung Galaxy S25 Ultra",
        year: 2025,
        ram: [12, 16],
        rom: [256, 512, 1024],
        processor: "Snapdragon 8 Elite",
        dpi: 480,
        fire: 48,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "iPhone 15 Pro",
        year: 2023,
        ram: [8],
        rom: [128, 256, 512, 1024],
        processor: "Apple A17 Pro",
        dpi: 460,
        fire: 45,
        sens: [185, 180, 175, 165, 85, 110]
    },
    {
        name: "iPhone 16 Pro",
        year: 2024,
        ram: [8],
        rom: [128, 256, 512, 1024],
        processor: "Apple A18 Pro",
        dpi: 460,
        fire: 45,
        sens: [185, 180, 175, 165, 85, 110]
    },
    {
        name: "Realme GT 6",
        year: 2024,
        ram: [8, 12, 16],
        rom: [256, 512],
        processor: "Snapdragon 8s Gen 3",
        dpi: 480,
        fire: 50,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "OnePlus 12",
        year: 2024,
        ram: [12, 16],
        rom: [256, 512],
        processor: "Snapdragon 8 Gen 3",
        dpi: 480,
        fire: 50,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "Vivo V30",
        year: 2024,
        ram: [8, 12],
        rom: [128, 256],
        processor: "Snapdragon 7 Gen 3",
        dpi: 450,
        fire: 52,
        sens: [185, 180, 175, 165, 90, 115]
    },
    {
        name: "iQOO Neo 9 Pro",
        year: 2024,
        ram: [8, 12],
        rom: [128, 256],
        processor: "Snapdragon 8 Gen 2",
        dpi: 480,
        fire: 50,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "Motorola Edge 50 Pro",
        year: 2024,
        ram: [8, 12],
        rom: [256, 512],
        processor: "Snapdragon 7 Gen 3",
        dpi: 450,
        fire: 50,
        sens: [185, 180, 175, 165, 90, 115]
    },
    {
        name: "Infinix GT 20 Pro",
        year: 2024,
        ram: [8, 12],
        rom: [256],
        processor: "Dimensity 8200 Ultimate",
        dpi: 480,
        fire: 52,
        sens: [190, 185, 180, 175, 95, 120]
    },
    {
        name: "Tecno Pova 6 Pro",
        year: 2024,
        ram: [8, 12],
        rom: [256],
        processor: "Dimensity 6080",
        dpi: 450,
        fire: 55,
        sens: [185, 180, 175, 165, 90, 115]
    }
];

const search = document.getElementById("mobileSearch");
const datalist = document.getElementById("mobileList");
const result = document.getElementById("result");
const error = document.getElementById("error");

let selectedPhone = null;

// Add mobile names to search suggestions
phones.forEach(phone => {
    const option = document.createElement("option");
    option.value = phone.name;
    datalist.appendChild(option);
});

// Display mobile settings
function getSettings() {

    const model = search.value.trim().toLowerCase();

    selectedPhone = phones.find(phone =>
        phone.name.toLowerCase() === model
    );

    if (!selectedPhone) {
        result.hidden = true;
        error.textContent =
            "Mobile model not found! Please select a listed model.";
        return;
    }

    error.textContent = "";
    result.hidden = false;

    const phone = selectedPhone;

    document.getElementById("phoneName").textContent =
        phone.name;

    document.getElementById("phoneYear").textContent =
        "MODEL YEAR: " + phone.year;

    document.getElementById("processor").textContent =
        phone.processor;

    document.getElementById("dpi").textContent =
        phone.dpi;

    document.getElementById("fireButton").textContent =
        Math.min(phone.fire, 60) + " / 100";

    // RAM options
    const ram = document.getElementById("ram");
    ram.innerHTML = "";

    phone.ram.forEach(value => {
        ram.add(new Option(value + " GB", value));
    });

    // ROM options
    const rom = document.getElementById("rom");
    rom.innerHTML = "";

    phone.rom.forEach(value => {
        const label = value === 1024
            ? "1 TB"
            : value + " GB";

        rom.add(new Option(label, value));
    });

    // Sensitivity values
    const ids = [
        "general",
        "redDot",
        "scope2",
        "scope4",
        "sniper",
        "freeLook"
    ];

    ids.forEach((id, index) => {
        document.getElementById(id).textContent =
            phone.sens[index];
    });
}

// Search button
document.getElementById("searchBtn")
    .addEventListener("click", getSettings);

// Enter key search
search.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        getSettings();
    }
});

// Copy all settings
document.getElementById("copyBtn")
    .addEventListener("click", async () => {

        if (!selectedPhone) return;

        const phone = selectedPhone;

        const text = `
FREE FIRE SENSITIVITY

Mobile: ${phone.name}
Year: ${phone.year}
RAM: ${document.getElementById("ram").value} GB
ROM: ${document.getElementById("rom").selectedOptions[0].text}
Processor: ${phone.processor}

DPI: ${phone.dpi}
Fire Button: ${Math.min(phone.fire, 60)}

General: ${phone.sens[0]}
Red Dot: ${phone.sens[1]}
2X Scope: ${phone.sens[2]}
4X Scope: ${phone.sens[3]}
Sniper Scope: ${phone.sens[4]}
Free Look: ${phone.sens[5]}
        `;

        try {
            await navigator.clipboard.writeText(text);
            document.getElementById("copyBtn").textContent =
                "✓ COPIED SUCCESSFULLY!";
        } catch {
            document.getElementById("copyBtn").textContent =
                "COPY FAILED - USE HTTPS OR LOCALHOST";
        }
    });
