 const el = document.getElementById('btn1');
 

el.addEventListener('mouseover', () => {
        document.getElementById('btn1').innerText+='!'
})
el.addEventListener('click', () => {
        alert('hi')
})