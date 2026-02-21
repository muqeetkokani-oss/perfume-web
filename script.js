let cart = [];
let totalAmount = 0;

function addToCart(name, price) {
    cart.push({name, price});
    totalAmount += price;
    displayCart();
}

function displayCart() {
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - Rs " + item.price;
        cartItems.appendChild(li);
    });

    document.getElementById("total").textContent = "Total: Rs " + totalAmount;
}

function showCheckout() {
    document.getElementById("checkout").classList.remove("hidden");
}

function placeOrder() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;

    if(name === "" || phone === "" || address === "") {
        alert("Please fill all fields!");
        return;
    }

    let orderDetails = "New Order:%0A";
    cart.forEach(item => {
        orderDetails += item.name + " - Rs " + item.price + "%0A";
    });

    orderDetails += "Total: Rs " + totalAmount + "%0A";
    orderDetails += "Name: " + name + "%0A";
    orderDetails += "Phone: " + phone + "%0A";
    orderDetails += "Address: " + address;

    // Replace with your WhatsApp number
    window.location.href = "https://wa.me/03312365209?text=" + orderDetails;
}