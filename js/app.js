import {
  database,
  ref,
  push,
  onValue
} from "./firebase.js";

// Ambil elemen HTML
const form = document.getElementById("guestForm");

const listTamu = document.getElementById("listTamu");

// Referensi database
const tamuRef = ref(database, "daftar_tamu");


// ======================
// KIRIM DATA
// ======================

form.addEventListener("submit", function(e){

  e.preventDefault();

  // Ambil isi input
  const nama =
    document.getElementById("nama").value;

  const jumlah =
    document.getElementById("jumlah").value;

  const pesan =
    document.getElementById("pesan").value;

  // Kirim ke Firebase
  push(tamuRef, {
    nama: nama,
    jumlah: jumlah,
    pesan: pesan,
    waktu: new Date(). toLocaleString()
  });

  // Reset form
  form.reset();

});


// ======================
// TAMPILKAN DATA REALTIME
// ======================

onValue(tamuRef, (snapshot) => {

  // Kosongkan list dulu
  listTamu.innerHTML = "";

  // Loop semua data
  snapshot.forEach((childSnapshot) => {

    const data = childSnapshot.val();

    // Tampilkan ke HTML
    listTamu.innerHTML += `
    
      <div class="card">

        <h3>${data.nama}</h3>

        <p>
          Jumlah hadir:
          ${data.jumlah}
        </p>

        <p>
          ${data.pesan}
        </p>

        <small>
         ${data.waktu}
        </small>

      </div>

    `;

  });

});