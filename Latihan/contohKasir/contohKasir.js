const tombol = 
document.getElementById("addBtn")

const hitung = () => {
    let bayar = 
    document.getElementById("belanja").value

    let diskon = 0
    if(bayar >= 200000){
        diskon = 20
    } else if (bayar >= 100000){
        diskon = 10
    }else if (bayar >= 500000){
        diskon = 5
    }

    let hasilDiskon = bayar * diskon / 100
    let hasilAkhir = bayar - hasilDiskon

     
    let notif 
    switch(diskon){
        case 20: 
        notif = "anda mendapatkan diskon 20%"
        break
        case 10: 
        notif = "tambah belanja hingga 200000 agar dapat diskon 20%"
        break
        case 5: 
        notif = "tambah belanja hingga 100000 agar dapat diskon 10%"
        break
        default:
            notif = "tambah belanja hingga 500000 agar dapat diskon 5%"

    }


    let hasil =
    document.getElementById("hasil") 
    hasil.innerHTML = 
    `<p>Diskon: ${diskon}%</p>
    <p>pembayaran: ${bayar}</p>
    <p>jumlah diskon: ${hasilDiskon}</p>
    <p>total pembayaran: ${hasilAkhir}</p>
    <p> ${notif}</p>`

}

tombol.addEventListener("click", hitung)