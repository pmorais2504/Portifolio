const moon = document.getElementById('moon')
const html = document.documentElement ;
const butn = document.querySelector(".botao_claro_escuro")

const savedTheme = localStorage.getItem('Theme');
if(savedTheme){
    html.setAttribute('data-theme',savedTheme);
    document.documentElement.style.setProperty('--text-color', '#ffffff')

}
else{
    html.setAttribute('data-theme','dark')
}

moon.addEventListener('click',()=>{
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('Theme', newTheme);
})