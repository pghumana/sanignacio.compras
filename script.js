function entrarCurso(){

  document.getElementById("home").style.display = "none";

  document.getElementById("curso").style.display = "block";

  window.scrollTo(0,0);

}
function mostrarMensaje(){

  alert(
    "Bienvenido al módulo de Gestión de Compras del Colegio San Ignacio de Loyola."
  );

}


const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

  counter.innerText = '0';

  const updateCounter = () => {

    const target = +counter.getAttribute('data-target');

    const current = +counter.innerText;

    const increment = target / 80;

    if(current < target){

      counter.innerText = `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter, 30);

    }else{

      counter.innerText = target;

    }
  };

  updateCounter();

});

const topBtn = document.getElementById("topBtn");

window.onscroll = function(){

  if(
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ){

    topBtn.style.display = "block";

  }else{

    topBtn.style.display = "none";

  }

};

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top:0,
    behavior:'smooth'

  });

});

function calificarQuiz(){

  let respuestasCorrectas = 0;

  const respuestas = document.querySelectorAll(
    'input[value="correcto"]:checked'
  );

  respuestasCorrectas = respuestas.length;

  const resultado = document.getElementById("resultado");

  resultado.style.display = "block";

  if(respuestasCorrectas === 5){

    resultado.innerHTML =
      " Excelente. Obtuviste 5/5 respuestas correctas.";

    resultado.style.background = "#d4edda";
    resultado.style.color = "#155724";

  }else if(respuestasCorrectas >= 3){

    resultado.innerHTML =
      ` Buen trabajo. Obtuviste ${respuestasCorrectas}/5 respuestas correctas.`;

    resultado.style.background = "#fff3cd";
    resultado.style.color = "#856404";

  }else{

    resultado.innerHTML =
      ` Debes repasar la inducción. Resultado: ${respuestasCorrectas}/5`;

    resultado.style.background = "#f8d7da";
    resultado.style.color = "#721c24";

  }

  resultado.scrollIntoView({
    behavior:"smooth"
  });

}
