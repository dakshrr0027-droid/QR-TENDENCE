let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];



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
                <td style=\"color: blue;\">${roll}</td>
                <td style=\"color: burlywood; font-family:Bahnschrift SemiBold;\">${info.name}</td>
                <td style=\"color: burlywood;\">${info.cands}</td>
                <td style=\"color: green; font-weight: bold;\">${info.status}</td>
                <td style=\"color: blue;\">${info.count}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    })
}

displayAttendance();

function removeAtend(){
     

}
addEventListener("dblclick",removeAtend)