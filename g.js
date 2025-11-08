let students = JSON.parse(localStorage.getItem("students")) || [];



document.getElementById('generateBtn').addEventListener('click',function() {
    let name = document.getElementById('name').value.trim();
    let roll = document.getElementById('roll').value.trim();
    let cands = document.getElementById('cands').value.trim();
    let qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = "";

    if (!name || !roll || !cands) {
        alert('Please Enter all the entries')
        return;
    }

    const qrData = `${roll}|${name}|${cands}`
    new QRCode(qrContainer,{
        text: qrData,
        width: 180,
        height: 180,
    })

    if (!students.some((s)=> s.roll === roll)) {
        students.push({roll,name,cands})
        localStorage.setItem('students', JSON.stringify(students));
    }

    const qrDisplayContainer = document.getElementById("qrDisplayContainer");
    const userInfo = document.getElementById("userInfo")
    userInfo.innerHTML = `<strong>Name:</strong> ${name} <br> <strong>Roll:</strong> ${roll} <br> <strong> CLASS & SEC. :</strong>${cands}`;
    qrDisplayContainer.style.display = 'block';

    document.getElementById("name").value = '';
    document.getElementById("roll").value = '';
    document.getElementById("cands").value = '';
    displayAttendance()
})









document.getElementById('downloadQrBtn').addEventListener('click', ()=> {
    const qrDisplayContainer = document.querySelector('img');
    html2canvas(qrDisplayContainer).then(canvas => {
        const link = document.createElement('a');
        link.download = 'qr_code.png';
        link.href = canvas.toDataURL();
        link.click();
    })
})