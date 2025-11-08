let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];



function onScanSuccess(decodedText){
    const [roll, name,cands] = decodedText.split('|')
    if (!roll || !name || !cands) {
        alert('Invalid QR Code!');
        return;
    }

    attendance.push({roll, name,cands, status: 'Present'});
    localStorage.setItem('attendance', JSON.stringify(attendance));
    displayAttendance();
}

function onScanError(err){
    console.log(err)
}

const html5QrcodeScanner = new Html5QrcodeScanner(
    "reader",
    {fps: 10, qrbox: 250},
    false
);

html5QrcodeScanner.render(onScanSuccess, onScanError)






function displayAttendance(){
    const tbody = document.querySelector("#attendanceTable tbody")
    tbody.innerHTML = ""

    const data = JSON.parse(localStorage.getItem("attendance")) || [];
   
    const countMap = {}
    data.forEach(item => {
        if (!countMap[item.roll]) {
            countMap[item.roll] = {name: item.name, count: 0, status: item.status, cands:item.cands}
        }
        countMap[item.roll].count++;
    });

    Object.entries(countMap).forEach(([roll, info])=>{
        
        let row = `
            <tr> 
                <td style=\"color: ;\">${roll}</td>
                <td style=\"color: burlywood;\">${info.name}</td>
                <tdstyle=\"color: burlywood;\">${info.cands}</td>
                <td style=\"color: green;\">${info.status}</td>
                <td style=\"color: blue;\">${info.count}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    })
}

displayAttendance();




