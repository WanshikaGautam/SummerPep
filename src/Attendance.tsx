import { useState } from "react";

function Attendance() {

const API_URL="https://662203b327fcd16fa6c87950.mockapi.io/api/v1/feedback";

const [attendance,setAttendance]=useState({
student:"",
date:"",
status:""
});

const handle=(e:React.ChangeEvent<HTMLInputElement>)=>{
setAttendance({...attendance,[e.target.name]:e.target.value});
};

const submit=async(e:React.FormEvent)=>{
e.preventDefault();

await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(attendance)
});

alert("Attendance Saved");

setAttendance({
student:"",
date:"",
status:""
});

};

return(

<div className="flex justify-center items-center min-h-screen bg-gray-100">

<form
onSubmit={submit}
className="bg-white p-8 rounded-xl shadow-lg w-96"
>

<h1 className="text-2xl font-bold mb-5">
Attendance Form
</h1>

<input
name="student"
value={attendance.student}
onChange={handle}
placeholder="Student Name"
className="border p-2 w-full mb-3"
/>

<input
name="date"
type="date"
value={attendance.date}
onChange={handle}
className="border p-2 w-full mb-3"
/>

<input
name="status"
value={attendance.status}
onChange={handle}
placeholder="Present / Absent"
className="border p-2 w-full mb-5"
/>

<button className="bg-purple-600 text-white w-full p-2 rounded">
Submit
</button>

</form>

</div>

);

}

export default Attendance;