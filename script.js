// Script for navigation bar
const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
    console.log("clicked");
  });
}

if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
    console.log("clicked");
  });
}

// Cart functionality
document.addEventListener("DOMContentLoaded", () => {
  const cartButtons = document.querySelectorAll(".cart-icon a");

  cartButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();

      const product = button.closest(".products");
      const image = product.querySelector("img").src;
      const name = product.querySelector("h5").textContent;
      const price = product.querySelector("h4").textContent;

      const productDetails = {
        image,
        name,
        price,
        quantity: 1,
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existingProduct = cart.find(
        (item) => item.name === productDetails.name
      );
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cart.push(productDetails);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Item added to cart!");
      updateCartTotals(); 
    });
  });

  if (window.location.pathname.includes("cart.html")) {
    const cartTable = document.querySelector("tbody");
    const subtotalElem = document.getElementById("subtotal-price");
    const totalElem = document.getElementById("total-price");
    const couponCodeInput = document.getElementById("coupon-code");
    const applyCouponButton = document.getElementById("apply-coupon");

    const couponCodes = {
      "DISCOUNT10": 0.1, 
      "DISCOUNT20": 0.2, 
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function updateCartTotals() {
      let subtotal = 0;
      cart.forEach((item) => {
        subtotal += parseFloat(item.price.replace("$", "")) * item.quantity;
      });

      const couponCode = couponCodeInput.value.toUpperCase();
      let discount = 0;

      if (couponCodes[couponCode]) {
        discount = couponCodes[couponCode];
      }

      // Apply the discount to the subtotal
      const total = subtotal - subtotal * discount;

      // Update the UI with the new prices
      subtotalElem.textContent = `$${subtotal.toFixed(2)}`;
      totalElem.textContent = `$${total.toFixed(2)}`;

      // Display a message based on the coupon validity
      if (couponCode && !couponCodes[couponCode]) {
        alert("Invalid coupon code!");
      } else if (couponCode && couponCodes[couponCode]) {
        alert("Coupon applied successfully!");
      }
    }

    // Add products to the cart table
    cart.forEach((item) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td><a href="#" class="remove-item"><i class="bi bi-x-circle"></i></td>
        <td><img src="${item.image}" alt="${item.name}" /></td>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td><input type="number" value="${item.quantity}" class="item-quantity" /></td>
        <td>${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}</td>
      `;
      cartTable.appendChild(row);
    });

    // Remove item from cart
    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const row = button.closest('tr');
        const itemName = row.children[2].textContent;

        cart = cart.filter(item => item.name !== itemName);
        localStorage.setItem('cart', JSON.stringify(cart));

        row.remove();
        updateCartTotals();
      });
    });

    // Update Quantity
    cartTable.addEventListener("change", (e) => {
      if (e.target.classList.contains("item-quantity")) {
        const row = e.target.closest("tr");
        const itemName = row.children[2].textContent;
        const newQuantity = parseInt(e.target.value);

        // Update local storage
        const product = cart.find((item) => item.name === itemName);
        product.quantity = newQuantity;
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update Subtotal
        row.children[5].textContent = (
          parseFloat(product.price.replace("$", "")) * newQuantity
        ).toFixed(2);

        updateCartTotals();
      }
    });

    // Apply coupon functionality
    applyCouponButton.addEventListener("click", () => {
      updateCartTotals();
    });

    // Update the cart totals when page is loaded or when items are changed
    updateCartTotals();
  }
});
