alert ("Welcome to my page")
function mula(){
	alert ("Start filling the form");}
function hantar(){
	var nama=document.getElementById("nama").value;
	var phone=document.getElementById("phone").value;
	alert ("Terima Kasih "+nama+" We will contact you on " +phone); 
	document.getElementById("result").innerHTML="Terima Kasih "+nama+" We will contact you on" +phone; 
	}
	function darkMode(){
	document.getElementById("page").style.backgroundColor="#5D2F77";
	document.getElementById("page").style.backgroundColor="#5D2F77";
	document.getElementById("page").style.color="#E9B3FB";
	}
	function LightMode(){
	document.getElementById("page").style.backgroundColor="#E6E6FA";
	document.getElementById("page").style.color="purple";
	}
	
function increaseText () {
	document.getElementById("page").style.fontSize="26px"; }
	
function decreaseText () {
	document.getElementById("page").style.fontSize="10px"; }
	
