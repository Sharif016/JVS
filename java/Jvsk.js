var inputt = document.getElementById("input");
var buttonn = document.getElementById("button");
button.onclick = function(){
    if(inputt.value <90 ){
      alert("spitzer winkel")
    }if(inputt.value==90 ){
      alert("rechter winkel")
    }if(inputt.value>90 && inputt.value <=179){
      alert("stumpfer winkel")
    }if(inputt.value>=180 && inputt.value <=359){
      alert("überstumpfer winkel")
    }if(inputt.value==360 ){
      alert("gestreckter winkel")
    }if(inputt.value>360){
        alert("bitte geben Sie mir rechtige winkel")
    }
}
    

    

    
