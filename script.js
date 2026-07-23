const topics = {
  trabalho: { number: '01', label: 'TRABALHO E FAMÍLIA', title: 'O trabalho organiza a vida coletiva', text: 'A legislação brasileira considera, entre outros critérios, a predominância de mão de obra da própria família e a gestão familiar do estabelecimento. Por isso, trabalho, renda e vida doméstica se articulam nesse modo de produção.' },
  cultura: { number: '02', label: 'CULTURA E MEMÓRIA', title: 'Saber fazer também é herança', text: 'Práticas adaptadas aos contextos socioculturais de cada região são valorizadas pela Embrapa. Técnicas de cultivo, sementes, receitas e celebrações podem guardar memórias e reforçar identidades comunitárias.' },
  mercado: { number: '03', label: 'MERCADO E CONSUMO', title: 'O alimento tem uma história', text: 'A produção pode ter destino para subsistência ou comercialização, como registra o Censo Agropecuário. Ao comprar em feiras e circuitos locais, consumidores tornam mais visível a relação social por trás dos alimentos.' },
  cooperacao: { number: '04', label: 'COOPERAÇÃO LOCAL', title: 'Juntos, os vínculos crescem', text: 'Associações e cooperativas são exemplos de ação coletiva. Elas podem facilitar o compartilhamento de recursos, a comercialização e o acesso a políticas públicas voltadas à agricultura familiar.' }
};
document.querySelectorAll('.connection').forEach(button => button.addEventListener('click', () => {
  const item = topics[button.dataset.topic];
  document.querySelectorAll('.connection').forEach(element => element.classList.remove('active'));
  button.classList.add('active');
  document.getElementById('topic-number').textContent = item.number;
  document.getElementById('topic-label').textContent = item.label;
  document.getElementById('topic-title').textContent = item.title;
  document.getElementById('topic-text').textContent = item.text;
}));
const range = document.getElementById('familias');
range.addEventListener('input', () => {
  const families = Number(range.value);
  document.getElementById('familias-valor').textContent = `${families} famílias`;
  document.getElementById('renda-valor').textContent = new Intl.NumberFormat('pt-BR', { style:'currency', currency:'BRL', maximumFractionDigits:0 }).format(families * 500);
  document.getElementById('pessoas-valor').textContent = `${families * 4} pessoas`;
});
const questions = [
  { question:'Segundo a Lei nº 11.326/2006, qual característica ajuda a definir a agricultura familiar?', answers:['Gestão do estabelecimento pela família.','Uso obrigatório de máquinas agrícolas.','Produção exclusiva para exportação.'], correct:0, explanation:'Isso mesmo! A lei considera a gestão familiar, além de outros requisitos como mão de obra predominantemente familiar.' },
  { question:'Quando uma cooperativa compra insumos em conjunto, qual conceito sociológico aparece com mais força?', answers:['Ação coletiva.','Individualismo.','Consumo passivo.'], correct:0, explanation:'Certo! A cooperação organiza interesses comuns para ampliar a força do grupo.' },
  { question:'Por que o Censo Agropecuário é importante para as políticas públicas?', answers:['Porque registra dados sobre produtores, trabalho, terras e produção.','Porque substitui a participação das comunidades.','Porque mede apenas o preço dos alimentos.'], correct:0, explanation:'Perfeito! O IBGE produz informações que ajudam a conhecer a realidade rural e avaliar políticas públicas.' }
];
let currentQuestion = 0; const answers = document.getElementById('answers'); const feedback = document.getElementById('quiz-feedback'); const next = document.getElementById('next-question');
function renderQuestion() { const item=questions[currentQuestion]; document.getElementById('question-number').textContent=currentQuestion+1; document.getElementById('question').textContent=item.question; answers.innerHTML=''; feedback.textContent=''; next.hidden=true; item.answers.forEach((answer,index)=>{ const button=document.createElement('button'); button.className='answer'; button.textContent=answer; button.addEventListener('click',()=>chooseAnswer(index)); answers.appendChild(button); }); }
function chooseAnswer(choice) { const item=questions[currentQuestion]; document.querySelectorAll('.answer').forEach((button,index)=>{ button.disabled=true; if(index===item.correct) button.classList.add('correct'); }); if(choice!==item.correct) document.querySelectorAll('.answer')[choice].classList.add('incorrect'); feedback.textContent=(choice===item.correct?'':'Quase! ')+item.explanation; next.hidden=false; next.textContent=currentQuestion===questions.length-1?'Recomeçar quiz ↻':'Próxima questão →'; }
next.addEventListener('click',()=>{ currentQuestion=currentQuestion===questions.length-1?0:currentQuestion+1; renderQuestion(); });
document.querySelector('.menu-button').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));
renderQuestion();
