// Officer panel interactions

document.querySelectorAll(".approve-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
    alert("Request Approved");
    });
    });
    
    document.querySelectorAll(".reject-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
    alert("Request Rejected");
    });
    });