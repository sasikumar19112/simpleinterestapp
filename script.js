const calckbtn=document.getElementById("calck");
calckbtn.addEventListener("click",function(event){
    event.preventDefault();

    let p=document.getElementById("principal").value
    let t=document.getElementById("timespan").value
    let r=document.getElementById("rate").value
    
    p=Number(p);
    t=Number(t);
    r=Number(r);


    if(p>0 && t>0 && r>0){


    



    let result = getSimpleInterest(p,t,r);
    let amount=p + result;
    document.getElementById('resultBox').classList .add("show")
    document.getElementById('p').innerHTML= p
    document.getElementById('t').innerHTML= t
    document.getElementById('r').innerHTML= r
    document.getElementById('result').innerHTML= result
    document.getElementById('amount').innerHTML= amount
      
    document.getElementById("principal").value=''
    document.getElementById("timespan").value=''
    document.getElementById("rate").value=''
    
 


    }else{
       alert('please enter all fields.')
    }

})

function getSimpleInterest(p,t,r){
    let si=(p*t*r)/100;
    return si;
}