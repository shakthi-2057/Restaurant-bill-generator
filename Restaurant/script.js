// Generate Bill Button
document.getElementById("generateBtn").addEventListener("click", generateBill);

// Reset Button
document.getElementById("resetBtn").addEventListener("click", resetForm);

// Print Button
document.getElementById("printBtn").addEventListener("click", printBill);

// Generate Bill Function
function generateBill() {

    // Customer Details
    let customerName = document.getElementById("customerName").value;
    let tableNumber = document.getElementById("tableNumber").value;
    let payment = document.getElementById("payment").value;

    // Validation
    if (customerName === "" || tableNumber === "") {
        alert("Please enter Customer Name and Table Number.");
        return;
    }

    // Bill Number
    let billNumber = Math.floor(Math.random() * 9000) + 1000;

    // Date & Time
    let today = new Date();

    let date =
        today.getDate() + "/" +
        (today.getMonth() + 1) + "/" +
        today.getFullYear();

    let time = today.toLocaleTimeString();

    // Variables
    let subtotal = 0;
    let billItems = "";

    // ---------------- Pizza ----------------
    if (document.getElementById("pizza").checked) {

        let qty = Number(document.getElementById("pizzaQty").value);

        if (qty > 0) {

            let total = qty * 250;

            subtotal += total;

            billItems += `
            <tr>
                <td>Pizza</td>
                <td>${qty}</td>
                <td>250</td>
                <td>${total}</td>
            </tr>
            `;
        }
    }

    // ---------------- Burger ----------------
    if (document.getElementById("burger").checked) {

        let qty = Number(document.getElementById("burgerQty").value);

        if (qty > 0) {

            let total = qty * 150;

            subtotal += total;

            billItems += `
            <tr>
                <td>Burger</td>
                <td>${qty}</td>
                <td>150</td>
                <td>${total}</td>
            </tr>
            `;
        }
    }

    // ---------------- Pasta ----------------
    if (document.getElementById("pasta").checked) {

        let qty = Number(document.getElementById("pastaQty").value);

        if (qty > 0) {

            let total = qty * 180;

            subtotal += total;

            billItems += `
            <tr>
                <td>Pasta</td>
                <td>${qty}</td>
                <td>180</td>
                <td>${total}</td>
            </tr>
            `;
        }
    }

    // ---------------- Coke ----------------
    if (document.getElementById("coke").checked) {

        let qty = Number(document.getElementById("cokeQty").value);

        if (qty > 0) {

            let total = qty * 50;

            subtotal += total;

            billItems += `
            <tr>
                <td>Coke</td>
                <td>${qty}</td>
                <td>50</td>
                <td>${total}</td>
            </tr>
            `;
        }
    }

    // ---------------- Ice Cream ----------------
    if (document.getElementById("icecream").checked) {

        let qty = Number(document.getElementById("icecreamQty").value);

        if (qty > 0) {

            let total = qty * 100;

            subtotal += total;

            billItems += `
            <tr>
                <td>Ice Cream</td>
                <td>${qty}</td>
                <td>100</td>
                <td>${total}</td>
            </tr>
            `;
        }
    }

    // Check if no items selected
    if (subtotal === 0) {

        alert("Please select at least one food item.");

        return;
    }

    // GST
    let gst = subtotal * 0.05;

    // Discount
    let member =
        document.querySelector('input[name="member"]:checked').value;

    let discount = 0;

    if (member === "yes") {

        discount = subtotal * 0.10;

    }

    // Grand Total
    let grandTotal = subtotal + gst - discount;

    // Display Bill
    document.getElementById("billOutput").innerHTML = `

        <h3>🍽️ Tasty Bites Restaurant</h3>

        <p><strong>Bill No :</strong> ${billNumber}</p>

        <p><strong>Date :</strong> ${date}</p>

        <p><strong>Time :</strong> ${time}</p>

        <hr>

        <p><strong>Customer :</strong> ${customerName}</p>

        <p><strong>Table :</strong> ${tableNumber}</p>

        <table border="1" width="100%" cellspacing="0" cellpadding="8">

            <tr>

                <th>Item</th>

                <th>Qty</th>

                <th>Price</th>

                <th>Total</th>

            </tr>

            ${billItems}

        </table>

        <br>

        <p><strong>Subtotal :</strong> ₹${subtotal.toFixed(2)}</p>

        <p><strong>GST (5%) :</strong> ₹${gst.toFixed(2)}</p>

        <p><strong>Discount :</strong> ₹${discount.toFixed(2)}</p>

        <hr>

        <h2>Grand Total : ₹${grandTotal.toFixed(2)}</h2>

        <p><strong>Payment :</strong> ${payment}</p>

        <h3 style="color:green;">❤️ Thank You! Visit Again ❤️</h3>

    `;

}

// Reset Function
function resetForm() {

    location.reload();

}

// Print Function
function printBill() {

    window.print();

}