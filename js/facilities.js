const facilities = [
    {
        title: "Kitchen",
        desc: "Fully equipped kitchen with essential cookware and appliances.",
        img: "images/kitchen.png"
    },
    {
        title: "Mezzanine Floor",
        desc: "Spacious mezzanine floor for relaxation and seating.",
        img: "images/floor4.png"
    },
    {
        title: "Independent Balcony",
        desc: "Private balcony with scenic green views.",
        img: "images/balcony.png"
    },
    {
        title: "Common Parking",
        desc: "Safe and spacious common parking area.",
        img: "images/parking.png"
    },
    {
        title: "Hot Water",
        desc: "24/7 hot water facility available.",
        img: "images/hotwater.png"
    },
    {
        title: "Wi-Fi",
        desc: "High-speed Wi-Fi connectivity throughout the property.",
        img: "images/wifi.png"
    },
    {
        title: "Restaurant (On Basis)",
        desc: "Home-style meals available on prior request.",
        img: "images/restaurant.png"
    }
];

let index = 0;

function updateFacility() {
    document.getElementById("facilityTitle").innerText = facilities[index].title;
    document.getElementById("facilityDesc").innerText = facilities[index].desc;
    document.getElementById("facilityImage").src = facilities[index].img;
}

function nextFacility() {
    index = (index + 1) % facilities.length;
    updateFacility();
}

function prevFacility() {
    index = (index - 1 + facilities.length) % facilities.length;
    updateFacility();
}

updateFacility();
