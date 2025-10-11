document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("messageForm");
  const outNama = document.getElementById("out-nama");
  const outTanggal = document.getElementById("out-tanggal");
  const outGender = document.getElementById("out-gender");
  const outPesan = document.getElementById("out-pesan");
  const currentTime = document.getElementById("current-time");

  function updateClock() {
    currentTime.textContent = new Date().toLocaleString("id-ID");
  }
  updateClock();
  setInterval(updateClock, 1000);

  if (!form) {
    console.error("messageForm not found in DOM");
    return;
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();

    const nama = document.getElementById("name").value.trim();
    const tanggal = document.getElementById("date").value;
    const genderInput = document.querySelector('input[name="gender"]:checked');
    const gender = genderInput ? genderInput.value : "-";
    const pesan = document.getElementById("message").value.trim();

    if (!nama) {
      alert("Nama wajib diisi");
      return;
    }

    outNama.textContent = nama || "-";
    outTanggal.textContent = tanggal
      ? new Date(tanggal).toLocaleDateString("id-ID")
      : "-";
    outGender.textContent = gender;
    outPesan.textContent = pesan || "-";

    console.log("submitted", { nama, tanggal, gender, pesan });
  });
});
