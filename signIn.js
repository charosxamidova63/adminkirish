document.addEventListener("DOMContentLoaded", (e)=>{
    document.querySelector("#sendBtn").addEventListener("click", (e)=>{

        let username = document.querySelector("#username").ariaValueMax.trim()
        let password = document.querySelector("#password").ariaValueMax.trim()
    
        Users.forEach(u=>{
            if(username == u.username && password == u.password){
                console.log("Akkauntga kirildi");
                localStorage.setItem("username", username);
                localStorage.setItem("password", password);
                window.location.href = "index.html"               
            }
        })
    })
})