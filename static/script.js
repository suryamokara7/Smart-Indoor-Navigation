function searchDestination() {
    let destination = document.getElementById("destination").value.trim().toLowerCase();
    let result = document.getElementById("result");
    let route = document.getElementById("route");

   let campusMap = document.getElementById("campusMap");

let svgDocument = campusMap.contentDocument;
if (!svgDocument) {
    alert("Campus map is still loading. Please try again.");
    return;
}
let routeLayer = svgDocument.getElementById("routeLayer");
let routePath = svgDocument.getElementById("routePath");
    if (destination === "") {
        result.innerHTML = "Please enter a destination!";
        route.innerHTML = "";
        routeLayer.style.display = "none";
        return;
    }

    result.innerHTML = "Your destination is: " + destination;

    if (destination === "building b1") {
        route.innerHTML = "Route: Main Entrance → Walk straight down → Building B1";
        path = "M430 120 L430 570 L350 570";
    }
    else if (destination === "building b2") {
        route.innerHTML = "Route: Main Entrance → Walk towards the left → Building B2";
        path = "M430 120 L430 370 L210 370";
    }
    else if (destination === "canteen") {
        route.innerHTML = "Route: Main Entrance → Walk towards the left → Canteen";
        path = "M430 120 L430 370 L210 370 L210 250 L190 250";
    }
    else if (destination === "main entrance") {
        route.innerHTML = "You are already at the Main Entrance!";
        routeLayer.style.display = "none";
        return;
    }
    else {
        result.innerHTML = "Destination not found!";
        route.innerHTML = "";
        routeLayer.style.display = "none";
        return;
    }

    routePath.setAttribute("d", path);
    routeLayer.style.display = "block";
}