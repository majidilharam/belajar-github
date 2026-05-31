var kota = "bandung"
var kota1 = "jakarta"

// console.log(kota)

const gender = "pria"
const genderLain = "perempuan"

// console.log(gender)
// console.log(genderLain)

const namaOrang = "majid";
const umurOrang = 19;
const hidup = true
const hobi = ["mancing", "memasak", "mabar"]
const dataDiri = {
    nama : namaOrang,
    umur : umurOrang,
    hidup,
    profesi : "pelatih kungfu"

}

if (umurOrang > 19) {
    console.log("boleh masuk ke bar")
}else if (umurOrang >= 15 && umurOrang < 20) {
    console.log("kamu boleh masuk ke bar, tapi jangan minum-minuman keras")
}
 else {
    console.log("maaf, kamu belum cukup umur untuk masuk ke bar")
}



// for(let i= 1 ; i <=10; i++) {
// console.log(i)
// }

// const nama = ["majid", "yapi", "aang", "fery", "alfa"]
// for(let i = 0 ; i < nama.length ; i++) {
//     console.log(nama[i])
// }

function luasSetiga(a,t) {
    const hasilLuas = (a * t) / 2
    return hasilLuas
}
const hasilLuasPertama = luasSetiga(8, 3)
const hasilLuasKedua = luasSetiga(10, 7)

console.log("hasil pertama: ", hasilLuasPertama)
console.log("hasil kedua: ", hasilLuasKedua)


const luasSegitiga2 = function (a, t) {
  const hasilLuas = (a * t) / 2;
  return hasilLuas;
};

const luasSegitiga3 = (a, t) => {
  const hasilLuas = (a * t) / 2;
  return hasilLuas;
};



