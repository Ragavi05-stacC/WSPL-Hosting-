const calc = document.getElementById("calc");

calc.addEventListener("click", function () {

    const priceInput = document.getElementById("price").value;
    const monthsInput = document.getElementById("months").value;
    const serversInput = document.getElementById("servers").value;

    // Before conversion
    console.log("Before Conversion:");
    console.log("Price:", typeof priceInput);
    console.log("Months:", typeof monthsInput);
    console.log("Servers:", typeof serversInput);

    // Convert to numbers
    const price = Number(priceInput);
    const months = Number(monthsInput);
    const servers = Number(serversInput);

    // After conversion
    console.log("After Conversion:");
    console.log("Price:", typeof price);
    console.log("Months:", typeof months);
    console.log("Servers:", typeof servers);

    // Validate inputs
    if (
        priceInput === "" ||
        monthsInput === "" ||
        serversInput === "" ||
        !Number.isFinite(price) ||
        !Number.isFinite(months) ||
        !Number.isFinite(servers) ||
        price < 0 ||
        months <= 0 ||
        servers <= 0
    ) {
        document.getElementById("total").textContent =
            "Please enter valid values.";
        return;
    }

    // Calculations
    const subtotal = price * months * servers;
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;

    // Display results
    document.getElementById("total").innerHTML =
        "Subtotal: ₹" + subtotal.toFixed(2) + "<br>" +
        "18% GST: ₹" + gst.toFixed(2) + "<br>" +
        "<strong>Grand Total: ₹" + grandTotal.toFixed(2) + "</strong>";
});