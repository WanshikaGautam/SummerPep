import { useState } from "react";

function Feedback() {

const API_URL="https://662203b327fcd16fa6c87950.mockapi.io/api/v1/feedback";

const [data,setData]=useState({
    name:"",
    feedback:""
});

const handleChange=(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
    setData({...data,[e.target.name]:e.target.value});
};

const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();

    await fetch(API_URL,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    });

    alert("Feedback Submitted");

    setData({
        name:"",
        feedback:""
    });

};

return(
<div className="flex justify-center items-center min-h-screen bg-gray-100">
<form onSubmit={handleSubmit}>

<h2 className="text-2xl font-bold mb-5>Feedback Form">
  Feedback Form
</h2>

<input
type="text"
name="name"
placeholder="Name"
value={data.name}
onChange={handleChange}
className="border p-2 flex-center justify-center items-center w-full mb-3"
/>

<input
name="feedback"
placeholder="Feedback"
value={data.feedback}
onChange={handleChange}
className="border p-2 flex-center justify-center items-center w-full mb-3"
/>

<button className="bg-blue-500 text-white  p-2 rounded">
    Submit
</button>

</form>
</div>
);

}

export default Feedback;