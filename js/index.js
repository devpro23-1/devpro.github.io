
const mesLogiciels = document.querySelectorAll(".listeLogiciels li");
let index = 0 ;
function anim(){
    index ++;
    // console.log(index);
    if(index >= mesLogiciels.length){
        index = 0;
    };
    mesLogiciels.forEach(v=>{
        v.classList.remove('animation');
    });
    mesLogiciels[index].classList.add("animation");
}
setInterval(anim , 1000);

//animation de la machine a ecrir\
const h1 = document.querySelector('h1');
let textIndex = 0;
let TextChart = 0;
let stop = false;
let text = ["Devpro, artiste 3D"];
function typingEffect() {
    const currentText = text[textIndex];
    if(!stop){
        h1.textContent = currentText.substring(0 , TextChart + 1);
        TextChart++;
        // console.log(h1.textContent);
        if(TextChart === currentText.length){
            stop = true;
            setTimeout(typingEffect , 1400);
            return;
        }
    }else{
            h1.textContent = currentText.substring(0 , TextChart -1);
            TextChart--;
            //si le texte est completemet efface
            if(TextChart === 0){
                stop = false;
                textIndex++;
                if(textIndex >= text.length){
                    textIndex = 0;
                }
            }
        }
    setTimeout(typingEffect , stop ? 60 : 120);
}
typingEffect();

//animation des images

tl = gsap.timeline();

window.addEventListener('load' , ()=>{
    tl.from('article',{
        opacity : 0,
        duration : 3,
        scale : 0.9,
        ease : 'power2-out'
    }
    )
    tl.from('.logo',{
        x:-500,
        duration : 2,
        stagger : 1.5,
        // ease : ('bouce' , 2)
    }, "-=2.75")
    tl.from('.profil',{
        x : 200,
        stagger : 0.2,
        duration : 1,
        ease:"power2-int"
    },"-=2")
    tl.from('.P',{
        y:-500,
        duration : 2,
        ease : ('bouce' , 2)
    }, "-=1.80")
    tl.from('.A',{
        y:-500,
        duration : 2,
        // ease : ('bouce' , 2),
        stagger : 1.2
    }, "-=1.5")    
    tl.from('.C',{
        y:-500,
        duration : 2,
        stagger : 1.5,
        // ease : ('bouce' , 2)
    }, "-=1.75")
});

//automatise la date d'active
const annee = document.getElementById('annee');
if(annee){
    const ans = new Date().getFullYear();
    annee.textContent = ans;
}
// metre la date de depart a jour
const debut = new Date(2024 , 10 , 5);
const annees = Math.floor((Date.now() - debut) /(365.25 * 24 * 60 * 60 *1000));
console.log(annees);
const experence = document.getElementById('experience');
if(experence){
    experence.textContent = annees;
};
