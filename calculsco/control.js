function CalculScore(){
    x=document.getElementById("l1").value
    y=document.getElementById("l2").value
    z=document.getElementById("l3").value

    score=(Number(x) + Number(y)+Number(z))/3 + bonnus()- Malus() 

    document.getElementById("res").innerHTML=score
}
function bonnus(){
    var b=0;
    switch(document.getElementById("li").selectedIndex){
        case (0):  b=0; break;
        case (1):  b=0.5;break;
        case (2):  b=1;break;
        case (3):  b=1.5;break;
    }
    if(document.getElementById("rd").checked){
        b=b+3.5
    } 
    return (b);
}
function Malus(){
    x=Number(document.getElementById("red").value)*1.5 

    y= Number(document.getElementById("adm").value*1.0);
    m=x+y;
    return (m);
}
function genererCaptcha(){
   
    car="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    cap="";
   
    for(i=0; i<10;i++){
        cap=cap+car.charAt(Math.trunc(Math.random()*36));
       
    }
        document.getElementById("aff").value=cap;
    return cap;
}
function verif(){
    ch=document.getElementById("aff").value
    rep=Number(document.getElementById("re").value)
    num="0123456789"
    nb=0
    for(i=0;i<ch.length;i++){
        if(num.indexOf(ch[i])!=-1){
            nb=nb+1
        }
    }
    if(nb==rep){
        alert("correct")
    }
    else{
        alert("fausse")
    }
}