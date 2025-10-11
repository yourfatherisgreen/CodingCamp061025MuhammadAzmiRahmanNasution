document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("message-form");
  const nameInput = document.getElementById("name");
  const dateInput = document.getElementById("date");
  const messageInput = document.getElementById("messageForm");
  const genderInputs = document.getElementsByName("gender");

  const outNama = document.getElementById("out-nama");
  const outTanggal = document.getElementById("out-tanggal");
  const outGender = document.getElementById("out-gender");
  const outPesan = document.getElementById("out-pesan");
  const outTime = document.getElementById("current-time");

  // Fungsi untuk update waktu saat ini
  function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleString("id-ID", {
      dateStyle: "full",
      timeStyle: "medium",
    });
    outTime.textContent = timeString;
  }

  // Jalankan fungsi waktu setiap detik
  setInterval(updateTime, 1000);
  updateTime();

  // Ketika form disubmit
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Ambil nilai dari form
    const nama = nameInput.value.trim();
    const tanggal = dateInput.value;
    const pesan = messageInput.value.trim();
    let gender = "";

    for (const g of genderInputs) {
      if (g.checked) {
        gender = g.value;
        break;
      }
    }

    // Validasi sederhana
    if (!nama || !tanggal || !gender || !pesan) {
      alert("Semua field wajib diisi!");
      return;
    }

    outNama.textContent = nama;
    outTanggal.textContent = tanggal;
    outGender.textContent = gender;
    outPesan.textContent = pesan;

    
    const usernameSpan = document.getElementById("username");
    usernameSpan.textContent = nama;

    // Reset form setelah submit
    form.reset();
  });
});
