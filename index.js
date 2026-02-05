const btn = document.getElementById('color-btn')
const colorInput = document.getElementById('color-input')
const dropdown = document.getElementById('dropdown')

btn.addEventListener('click', e => {
    e.preventDefault()
    // console.log(dropdown.value, colorInput.value.slice(1))
    fetch(`https://www.thecolorapi.com/scheme?hex=${colorInput.value.slice(1)}&mode=${dropdown.value}`,{
        method:"GET",
        headers:{
            "Content-Type":"application/json"
        }
    })
        .then(res => res.json())
        .then(data => {
            // console.log(data.colors)
            for(let i = 0; i < data.colors.length; i++){
                document.getElementById(`scheme-${i+1}-bg`).style.backgroundColor = data.colors[i].hex.value
                document.getElementById(`scheme-${i+1}-txt`).textContent = data.colors[i].hex.value
            }
        })
})