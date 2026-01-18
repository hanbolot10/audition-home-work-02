document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("nav-btn").addEventListener("click", function(){
    document.querySelector("header").classList.toggle("open")
  })
})