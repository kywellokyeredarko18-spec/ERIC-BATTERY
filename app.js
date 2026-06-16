// Eric Battery Services - App Logic

(function () {
  "use strict";

  // === Owner Profile ===
  var ownerPhoto = document.getElementById("ownerPhoto");
  var ownerPhotoPlaceholder = document.getElementById("ownerPhotoPlaceholder");
  var ownerPhotoInput = document.getElementById("ownerPhotoInput");
  var changePhotoBtn = document.getElementById("changePhotoBtn");
  var ownerName = document.getElementById("ownerName");
  var editNameBtn = document.getElementById("editNameBtn");

  // Load saved owner data from localStorage
  var savedPhoto = localStorage.getItem("ownerPhoto");
  var savedName = localStorage.getItem("ownerName");

  if (savedPhoto) {
    ownerPhoto.src = savedPhoto;
    ownerPhoto.classList.add("visible");
    ownerPhotoPlaceholder.classList.add("hidden");
    changePhotoBtn.classList.add("visible");
  }

  if (savedName) {
    ownerName.textContent = savedName;
  }

  // Click placeholder to upload photo
  ownerPhotoPlaceholder.addEventListener("click", function () {
    ownerPhotoInput.click();
  });

  // Click change photo button
  changePhotoBtn.addEventListener("click", function () {
    ownerPhotoInput.click();
  });

  // Handle photo upload
  ownerPhotoInput.addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (event) {
      var dataUrl = event.target.result;
      ownerPhoto.src = dataUrl;
      ownerPhoto.classList.add("visible");
      ownerPhotoPlaceholder.classList.add("hidden");
      changePhotoBtn.classList.add("visible");
      localStorage.setItem("ownerPhoto", dataUrl);
    };
    reader.readAsDataURL(file);
  });

  // Edit owner name
  editNameBtn.addEventListener("click", function () {
    var isEditing = ownerName.getAttribute("contenteditable") === "true";
    if (isEditing) {
      // Save
      ownerName.setAttribute("contenteditable", "false");
      ownerName.classList.remove("editing");
      localStorage.setItem("ownerName", ownerName.textContent.trim());
      editNameBtn.textContent = "\u270f\ufe0f";
    } else {
      // Start editing
      ownerName.setAttribute("contenteditable", "true");
      ownerName.classList.add("editing");
      ownerName.focus();
      editNameBtn.textContent = "\u2714\ufe0f";
    }
  });

  // Save name on Enter key
  ownerName.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      ownerName.setAttribute("contenteditable", "false");
      ownerName.classList.remove("editing");
      localStorage.setItem("ownerName", ownerName.textContent.trim());
      editNameBtn.textContent = "\u270f\ufe0f";
    }
  });

  // === Order Modal ===
  const modal = document.getElementById("orderModal");
  const modalClose = document.querySelector(".modal-close");
  const orderProductEl = document.getElementById("orderProduct");
  const orderPriceEl = document.getElementById("orderPrice");
  const orderForm = document.getElementById("orderForm");

  // Open order modal when "Order Now" is clicked
  document.querySelectorAll(".btn-buy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var product = btn.getAttribute("data-product");
      var price = btn.getAttribute("data-price");
      orderProductEl.textContent = product;
      orderPriceEl.textContent = price === "0" ? "Contact for Price" : "GHS " + price;
      modal.classList.remove("hidden");
    });
  });

  // Close modal
  if (modalClose) {
    modalClose.addEventListener("click", function () {
      modal.classList.add("hidden");
    });
  }

  // Close modal on outside click
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });

  // Handle order form submission
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("orderName").value;
    var phone = document.getElementById("orderPhone").value;
    var location = document.getElementById("orderLocation").value;
    var notes = document.getElementById("orderNotes").value;
    var product = orderProductEl.textContent;
    var price = orderPriceEl.textContent;

    // Build WhatsApp message
    var message = "Hello Eric Battery Services!%0A%0A";
    message += "I would like to order:%0A";
    message += "Product: " + encodeURIComponent(product) + "%0A";
    message += "Price: " + encodeURIComponent(price) + "%0A%0A";
    message += "My Details:%0A";
    message += "Name: " + encodeURIComponent(name) + "%0A";
    message += "Phone: " + encodeURIComponent(phone) + "%0A";
    message += "Location: " + encodeURIComponent(location) + "%0A";
    if (notes) {
      message += "Notes: " + encodeURIComponent(notes) + "%0A";
    }

    // Show success message in modal
    var successDiv = document.createElement("div");
    successDiv.className = "success-message";
    successDiv.textContent = "Order submitted! We will contact you shortly at " + phone;
    orderForm.parentNode.appendChild(successDiv);

    // Reset form after delay
    setTimeout(function () {
      orderForm.reset();
      modal.classList.add("hidden");
      if (successDiv.parentNode) {
        successDiv.parentNode.removeChild(successDiv);
      }
    }, 3000);
  });

  // Handle fault report form submission
  var faultForm = document.getElementById("faultForm");
  faultForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("customerName").value;
    var phone = document.getElementById("customerPhone").value;
    var vehicle = document.getElementById("vehicleType").value;
    var brand = document.getElementById("batteryBrand").value;
    var faultType = document.getElementById("faultType").value;
    var description = document.getElementById("faultDescription").value;
    var action = document.getElementById("preferredAction").value;

    // Build WhatsApp message for fault report
    var message = "Hello Eric Battery Services!%0A%0A";
    message += "BATTERY FAULT REPORT%0A";
    message += "===================%0A";
    message += "Name: " + encodeURIComponent(name) + "%0A";
    message += "Phone: " + encodeURIComponent(phone) + "%0A";
    if (vehicle) message += "Vehicle: " + encodeURIComponent(vehicle) + "%0A";
    if (brand) message += "Battery Brand: " + encodeURIComponent(brand) + "%0A";
    message += "Fault Type: " + encodeURIComponent(faultType) + "%0A";
    message += "Description: " + encodeURIComponent(description) + "%0A";
    message += "Preferred Action: " + encodeURIComponent(action) + "%0A";

    // Show success message
    var successDiv = document.createElement("div");
    successDiv.className = "success-message";
    successDiv.textContent = "Fault report submitted! We will review your issue and contact you at " + phone + " shortly.";
    faultForm.parentNode.appendChild(successDiv);

    // Reset form after delay
    setTimeout(function () {
      faultForm.reset();
      if (successDiv.parentNode) {
        successDiv.parentNode.removeChild(successDiv);
      }
    }, 4000);
  });

  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
