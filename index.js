function donate() {
  const name = prompt("Enter your name:");
  const amount = prompt("How much do you want to donate (₹)?");

  if (name && amount && !isNaN(amount)) {
    const upiID = "yourupi@okaxis"; // Replace this
    const upiLink = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;

    // Will later replace this with Firebase update
    document.getElementById("top-donor").textContent = `🌟 Top Donor: ${name} (₹${amount})`;

    window.location.href = upiLink;
  } else {
    alert("Please enter a valid name and amount.");
  }
}
