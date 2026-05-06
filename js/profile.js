document.addEventListener('DOMContentLoaded', async () => {
  const res = await apiRequest('api/auth/me.php');
  if (!res.ok || textOf(res.xml, 'is_logged_in') !== 'true') return;
  const user = res.xml.querySelector('user');
  const fullName = textOf(user, 'full_name');
  const [firstName, ...rest] = fullName.split(' ');
  const lastName = rest.join(' ');
  const inputs = document.querySelectorAll('.form-section.wide input, .form-section.wide textarea');
  if (inputs[0]) inputs[0].value = firstName || '';
  if (inputs[1]) inputs[1].value = lastName;
  if (inputs[2]) inputs[2].value = textOf(user, 'email');
  if (inputs[3]) inputs[3].value = textOf(user, 'phone');
  if (inputs[4]) inputs[4].value = textOf(user, 'dob');
  if (inputs[5]) inputs[5].value = textOf(user, 'address');
  if (inputs[6]) inputs[6].value = textOf(user, 'city');
  if (inputs[7]) inputs[7].value = textOf(user, 'state');
  if (inputs[8]) inputs[8].value = textOf(user, 'license_number');
  document.querySelector('.profile-name').textContent = fullName;
  document.querySelector('.profile-email').textContent = textOf(user, 'email');
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
  const avatar = document.querySelector(".profile-avatar");
  if (avatar) avatar.textContent = initials || "U";

  const bookingsRes = await apiRequest("api/bookings/list.php");
  if (bookingsRes.ok) {
    const bookings = [...bookingsRes.xml.querySelectorAll("booking")];
    const total = bookings.length;
    const days = bookings.reduce((sum, b) => sum + Number(textOf(b, "days_count") || 0), 0);
    const active = bookings.filter((b) => textOf(b, "status") === "active").length;
    const stats = document.querySelectorAll(".profile-stat");
    if (stats[0]) stats[0].querySelector(".num").textContent = String(total);
    if (stats[1]) stats[1].querySelector(".num").textContent = String(days);
    if (stats[2]) stats[2].querySelector(".num").textContent = total > 0 ? "5.0" : "N/A";
    if (stats[3]) stats[3].querySelector(".num").textContent = String(active);
  }

  document.querySelector('.btn.btn-primary').addEventListener('click', async () => {
    const fullNameInput = `${inputs[0].value} ${inputs[1].value}`.trim();
    if (fullNameInput.length < 3) {
      alert("Please enter a valid full name.");
      return;
    }
    if (!inputs[3].value.trim()) {
      alert("Please enter your phone number.");
      return;
    }
    if (!inputs[8].value.trim()) {
      alert("Please enter your driving license number.");
      return;
    }
    const payload = new URLSearchParams({ full_name: fullNameInput, phone: inputs[3].value, dob: inputs[4].value, address: inputs[5].value, city: inputs[6].value, state: inputs[7].value, license_number: inputs[8].value });
    const saved = await apiRequest('api/auth/update-profile.php', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: payload.toString() });
    alert(saved.message);
    if (saved.ok) {
      document.querySelector(".profile-name").textContent = fullNameInput;
    }
  });
});
