// DARK LIGHT TOGGLE

document.getElementById("themeToggle")
.addEventListener("change",function(){

document.body.classList.toggle("light");

});


// RESOLVE FRAUD

function resolveFraud(btn){

let row=btn.parentElement.parentElement;

row.cells[2].innerText="Resolved";
row.cells[2].className="active";

}


// ADD SCHEME

function addScheme(){

let table=document.getElementById("schemeTable");

let row=table.insertRow();

row.innerHTML=`
<td>New Scheme</td>
<td class="active">Active</td>
<td>0</td>
<td><button onclick="toggleScheme(this)">Deactivate</button></td>
`;

}


// TOGGLE SCHEME STATUS

function toggleScheme(btn){

if(btn.innerText==="Deactivate"){

btn.innerText="Activate";

}else{

btn.innerText="Deactivate";

}

}


// ADD ADMIN

function addAdmin(){

let table=document.getElementById("adminTable");

let row=table.insertRow();

row.innerHTML=`
<td>New Admin</td>
<td>Unknown</td>
<td class="active">Active</td>
<td>Now</td>
<td><button onclick="suspendAdmin(this)">Suspend</button></td>
`;

}


// SUSPEND ADMIN

function suspendAdmin(btn){

let row=btn.parentElement.parentElement;

row.cells[2].innerText="Suspended";
row.cells[2].className="suspended";

}


// CHART

const ctx=document.getElementById("chart");

new Chart(ctx,{
type:"bar",

data:{
labels:["Karnataka","Delhi","Gujarat","Maharashtra"],

datasets:[
{
label:"Fraud Cases",
data:[12,19,7,9],
backgroundColor:"orange"
},
{
label:"Welfare Distribution",
data:[40,35,25,30],
backgroundColor:"#00aaff"
}
]
},

options:{
responsive:true
}

});
// COUNTER ANIMATION

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = +counter.getAttribute("data-target");
    const speed = 200;

    const updateCount = () => {

        const count = +counter.innerText;

        const increment = target / speed;

        if(count < target){

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCount, 15);

        } else {

            counter.innerText = target;

        }

    };

    updateCount();

});