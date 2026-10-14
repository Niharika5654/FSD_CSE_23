const bookBtn = document.getElementById("bookBtn");

const acBus = document.getElementById("acBus");

const nonAcBus = document.getElementById("nonAcBus");

const selectedBusText = document.getElementById("selectedBusText");

acBus.addEventListener("change", function () {
  selectedBusText.textContent = "AC Bus : 2000";
});

nonAcBus.addEventListener("change", function () {
  selectedBusText.textContent = "Non-AC Bus : 1500";
});

bookBtn.addEventListener("click", function () {
  const username = document.getElementById("username").value.trim();

  const age = document.getElementById("age").value;

  const aadhaar = document.getElementById("aadhaar").value.trim();

  const city = document.getElementById("city").value;

  const date = document.getElementById("travelDate").value;

  const seat = document.getElementById("seat").value;

  const selectedBus = document.querySelector('input[name="bus"]:checked');

  if (username === "") {
    alert("Please enter User Name");
    return;
  }

  if (age === "") {
    alert("Please enter User Age");
    return;
  }

  if (aadhaar === "") {
    alert("Please enter Aadhaar Number");
    return;
  }

  if (city === "") {
    alert("Please select your city");
    return;
  }

  if (date === "") {
    alert("Please select travel date");
    return;
  }

  if (selectedBus === null) {
    alert("Please select Bus Type");
    return;
  }

  if (seat === "") {
    alert("Please select your seat");
    return;
  }

  const busType = selectedBus.value;

  const fare = selectedBus.dataset.price;

  document.getElementById("ticketName").textContent = username;

  document.getElementById("ticketAge").textContent = age;

  document.getElementById("ticketAadhaar").textContent = aadhaar;

  document.getElementById("ticketCity").textContent = city;

  document.getElementById("ticketDate").textContent = date;

  document.getElementById("ticketBus").textContent = busType;

  document.getElementById("ticketSeat").textContent = seat;

  document.getElementById("ticketFare").textContent = fare;

  document.getElementById("ticket").style.display = "block";

  document.getElementById("ticket").scrollIntoView({
    behavior: "smooth",
  });
});
