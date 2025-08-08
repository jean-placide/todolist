//const input = document.querySelector(".input");
const input = document.getElementById("input");
const button = document.getElementById("button")
const ul=document.getElementById("ul")
//const input=document.getElementsByTagName("input")
button.addEventListener("click",()=>{
    if(!input.value.length ){
       alert("ce champ est obligatoire à y saisir!!!")
       input.focus();

    }
    const li=document.createElement("li");
    const span=document.createElement("span");
   // console.log(input.value)
   const buttonde=document.createElement("buttonde")
   const checkbox=document.createElement("input")
   checkbox.type="checkbox"
   buttonde.classList.add("Delete")
  // buttonde.textContent=""
   buttonde.textContent="🗑️"
   span.textContent=input.value;
   //console.log(li)
   li.appendChild(span)
   li.appendChild(buttonde)
   li.appendChild(checkbox)
   ul.appendChild(li)
   console.log(li)
   input.value=""
   input.focus()


   buttonde.addEventListener("click", ()=>{
      li.remove()

   })

   checkbox.addEventListener("change",()=>{
      //console.log(checkbox.checked)
      if(checkbox.checked){
         span.style.textDecoration="line-through"
         console.log(span)
      }
      else{
         span.style.textDecoration="none"
      }
   })

});

//console.log(button);
