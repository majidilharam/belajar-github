
// const namaMahaSiswa = "majid";
// const umurMahaSiswa = 19;
// const statusMahaSiswa = "aktif";
// const hobiMahaSiswa = ["bermain alat musik", "bermain game", "membaca buku"];
// const dataProduk = {
//     nama: "biola",
//     harga: 350000,
//     stok: 1,
//     kategori: "alat musik"
// }
// console.log("nama mahasiswa: " + namaMahaSiswa)
// console.log("umur mahasiswa: " + umurMahaSiswa)
// console.log("status mahasiswa: " + statusMahaSiswa)
// console.log("hobi mahasiswa: " + hobiMahaSiswa)
// console.log(dataProduk)


// const totalHarga = 100000;
// const diskon = 10 / 100;
// const hargaDiskon = totalHarga * diskon;
// const hargaSetelahDiskon = totalHarga - hargaDiskon;

// console.log("harga setelah diskon: " + hargaSetelahDiskon)


// const nilaiUjian = 80;
// const hasilUjian = 60
// const lulus = hasilUjian >= nilaiUjian
// const remedial = hasilUjian < 79 && hasilUjian >= 50
// if (lulus) {
//     console.log("selamat, kamu lulus dengan nilai A")
// } else if (remedial) {
//     console.log("remedial")
// }   else {
//     console.log("maaf, kamu tidak lulus")
// }

// const tanggal = 20
// switch (tanggal){
//     case 19:
//     console.log("hari selasa");
//     break;
//      case 18:
//     console.log("hari senin");
//     break;
//      case 17:
//     console.log("hari minggu");
//     break;
//      case 16:
//     console.log("hari sabtu");
//     break;
//     default:
//         console.log("hari tidak tersedia")
    
// }



// const hitungTotal = (totalBelanja) => {
//   let persenDiskon = 0;
//   if (totalBelanja >= 200000) {
//     persenDiskon = 20;

//     const diskonBelanja = (totalBelanja * persenDiskon) / 100;
//     const diskon = diskonBelanja;

//     return {
//       totalBelanja: totalBelanja,
//       totalSetelahDiskon: totalBelanja - diskonBelanja,
//       diskon: diskon,
//       totalDiskon: persenDiskon + "%",
//     };
//   }
//   if (totalBelanja >= 100000) {
//     persenDiskon = 10;

//     const diskonBelanja = (totalBelanja * persenDiskon) / 100;
//     const diskon = diskonBelanja;
//     return {
//       totalBelanja: totalBelanja,
//       totalSetelahDiskon: totalBelanja - diskonBelanja,
//       diskon: diskon,
//       totalDiskon: persenDiskon + "%",
//     };
//   }
//   if (totalBelanja >= 50000) {
//     persenDiskon = 5;
//     const diskonBelanja = (totalBelanja * persenDiskon) / 100;
//     const diskon = diskonBelanja;
//     return {
//       totalBelanja: totalBelanja,
//       totalSetelahDiskon: totalBelanja - diskonBelanja,
//       diskon: diskon,
//       totalDiskon: persenDiskon + "%",
//     };
//   }
//   return { totalBelanja: totalBelanja };
// };
// const belanja = 250000;
// const hargaSetelahDiskon = hitungTotal(belanja);

// console.log("harga setelah diskon:", hargaSetelahDiskon);

 



// const nama = ["majid", "alfa", "yapi", "fery", "aang"]
// for (let orang = 0; orang < nama.length; orang++){
//   console.log(nama[orang])
// }

const siswa = [
  {
  nama: "andi",
  nilai: 70,
  hadir: true
},
  {
  nama: "deni",
  nilai: 75,
  hadir: false
},
  {
  nama: "budi",
  nilai: 85,
  hadir: true
},
  {
  nama: "alfa",
  nilai: 50,
  hadir: true
},
]

const prosesSiswa = (dataSiswa) => {

let kehadiran
switch(dataSiswa.hadir) {
  case true:
  kehadiran = "hadir"
  break
  case false:
    kehadiran = "tidak hadir"

}
let status 
if(dataSiswa.nilai >= 75 && dataSiswa.hadir){
  status = "anda lulus"
} else if (dataSiswa.nilai >= 75 && !dataSiswa.hadir){
  status = "kamu tidak lulus"
} else if (dataSiswa.nilai < 75 && dataSiswa.hadir){
  status = "kamu harus mengulang"
} else {
  status = "kamu tidak lulus"
}

return {
  nama: dataSiswa.nama,
  nilai: dataSiswa.nilai,
  absensi: kehadiran,
  status: status
}

}
  for(let data of siswa){
    console.log(prosesSiswa(data))
  }
  

