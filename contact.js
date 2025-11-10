const scriptURL ='https://script.google.com/macros/s/AKfycbw6d2FkgdQaTxj0vVn9P3A7QIR_2g2ndDVO7UOwWDPUPwF4onek-0IZp94jGN6oQbX_/exec'
const form=document.forms['contact-form']
form.addEventListener('submit',e =>{
e.preventDefault()
fetch(scriptURL, { method: 'POST', body:new FormData(form)})
.then(response => alert("Thank you! Your form is Submitted Successfully."))
.then(() => { window.location.reload();})
    .catch(error => console.error('Error!',error.message))
}

)