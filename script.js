const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let angulo = 0;
let zoom = 1;
let foco = null;

//constante com as informações dos planetas
const planetas = [
  { nome: "mercurio", distancia: 60, tamanho: 5, cor: "gray", velocidade: 0.4 },
  { nome: "venus", distancia: 90, tamanho: 8, cor: "orange", velocidade: 0.3 },
  { nome: "terra", distancia: 130, tamanho: 10, cor: "blue", velocidade: 0.2 },
  { nome: "marte", distancia: 170, tamanho: 7, cor: "red", velocidade: 0.18 },
  { nome: "jupiter", distancia: 230, tamanho: 18, cor: "#d9a066", velocidade: 0.12 },
  { nome: "saturno", distancia: 290, tamanho: 16, cor: "#e6c97a", velocidade: 0.09 },
  { nome: "urano", distancia: 340, tamanho: 12, cor: "#7ad9e6", velocidade: 0.07 },
  { nome: "netuno", distancia: 390, tamanho: 12, cor: "#4062ff", velocidade: 0.05 }
];
//duas interações: clicar no planeta ou digitar o nome e apertar enter
const input = document.getElementById("search");

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    buscarPlaneta();
  }
});
function buscarPlaneta() {
  
  const nome = document.getElementById("search").value.toLowerCase();
  const planeta = planetas.find(p => p.nome === nome);

  if (planeta) {
    foco = planeta;
  } else {
    foco = null;
  }
}

function desenhar() {
    
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // controle de estado para zoom e foco ->
  ctx.save();

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  //calculo da posição do foco
  let fx = 0;
  let fy = 0;

  if (foco) {
    fx = Math.cos(angulo * foco.velocidade) * foco.distancia;
    fy = Math.sin(angulo * foco.velocidade) * (foco.distancia * 0.7);
  }

  let targetZoom = foco ? 2 : 1;
  // interpolação para fluidez no zoom
  zoom += (targetZoom - zoom) * 0.05;

  // transformação para centralizar no foco e aplicar zoom
  ctx.translate(cx, cy);
  ctx.scale(zoom, zoom);
  ctx.translate(-fx, -fy);

  //sol
  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();

  // orbitas de cada planeta
  planetas.forEach(p => {
    ctx.beginPath();
    ctx.ellipse(0, 0, p.distancia, p.distancia * 0.7, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.stroke();
  });

  //desenhar cada planeta
  planetas.forEach(p => {
    const x = Math.cos(angulo * p.velocidade) * p.distancia;
    const y = Math.sin(angulo * p.velocidade) * (p.distancia * 0.7);

    ctx.beginPath();
    ctx.arc(x, y, p.tamanho, 0, Math.PI * 2);
    ctx.fillStyle = p.cor;
    ctx.fill();
    ctx.fillStyle = "white";
    ctx.font = "10px Arial";
    ctx.fillText(p.nome, x + 8, y - 8);

    // lua da terra
    if (p.nome === "terra") {
      const luaX = x + Math.cos(angulo * 2) * 20;
      const luaY = y + Math.sin(angulo * 2) * 10;

      ctx.beginPath();
      ctx.arc(luaX, luaY, 3, 0, Math.PI * 2);
      ctx.fillStyle = "white";
      ctx.fill();
    }

    // anel de saturno
    if (p.nome === "saturno") {
      ctx.beginPath();
      ctx.ellipse(x, y, p.tamanho + 8, p.tamanho + 3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,200,0.7)";
      ctx.stroke();
    }
  });

  angulo += 0.02;
  // <-- restaura o estado para evitar acúmulo de transformações ou seja: evitar que as alterações de zoom e foco não afetem os proximos
  //  frames
  ctx.restore();
  // monitor 60fps
  requestAnimationFrame(desenhar);
}
desenhar();
