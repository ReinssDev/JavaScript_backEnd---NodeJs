const rupiah = require('convert-to-rupiah');
const http = require('http');
const fs = require('fs');
const os = require('os');
const port = 5500;
const hostName = 'localhost';

const server = http.createServer((req, res) => {
    const tampilkan = () => {
        const nama = 'Dimas';
        let uang = 900000;
        let jajan = 150000;
        let sisa = uang - jajan;
        uang = rupiah.convertToRupiah(uang, {symbol: 'IDR'});
        jajan = rupiah.convertToRupiah(jajan, {symbol: 'IDR'});
        sisa = rupiah.convertToRupiah(sisa, {symbol: 'IDR'});

        fs.appendFile('sisauang.txt', sisa, () => {
            console.log('Data sisa uang berhasil disimpan');
        });

        const cpu = os.cpus();
        const ram = os.freemem();
        console.log(cpu);
        console.log(os);

        return `Nama saya adalah ${nama}, saya memiliki uang sebanyak ${uang}, saya ingin jajan, pada saat saya jajan saya menghabiskan uang sebanyak ${jajan}. Jadi, sisa uang saya sekarang adalah ${sisa}`
    }
    const status = res.statusCode = 200;
    res.end(tampilkan());
});

server.listen(port, hostName, () => {
    console.log(`Server berhasil di koneksikan ke dalam port :  ${port}`);
});