// Agenda simulada da Áurea: respeita os horários de funcionamento e gera
// ocupação determinística para que a vitrine pareça uma agenda real.

const HORARIOS_SEMANA = ['09:00', '10:30', '14:00', '16:30'];
const HORARIOS_SABADO = ['09:00', '11:00']; // sábado fecha às 14h
const DIAS_CURTOS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

function chave(data) {
  return data.toLocaleDateString('sv-SE');
}

function ocupado(data, hora) {
  const texto = `${chave(data)}|${hora}`;
  let h = 7;
  for (let i = 0; i < texto.length; i++) h = (h * 31 + texto.charCodeAt(i)) % 9973;
  return h % 3 === 0;
}

export function horariosDoDia(data, agora = new Date()) {
  const dia = data.getDay();
  if (dia === 0) return [];
  const base = dia === 6 ? HORARIOS_SABADO : HORARIOS_SEMANA;
  const hoje = chave(data) === chave(agora);
  return base.map((hora) => {
    const [h, m] = hora.split(':').map(Number);
    const passou = hoje && (h < agora.getHours() + 2 || (h === agora.getHours() + 2 && m <= agora.getMinutes()));
    return { hora, livre: !passou && !ocupado(data, hora) };
  });
}

export function proximosDias(quantidade = 10, agora = new Date()) {
  const dias = [];
  const cursor = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  while (dias.length < quantidade) {
    const horarios = horariosDoDia(cursor, agora);
    if (horarios.some((h) => h.livre)) dias.push({ data: new Date(cursor), horarios });
    cursor.setDate(cursor.getDate() + 1);
  }
  return dias;
}

export function proximosHorarios(quantidade = 4, agora = new Date()) {
  const lista = [];
  for (const dia of proximosDias(8, agora)) {
    for (const h of dia.horarios) {
      if (h.livre) lista.push({ data: dia.data, hora: h.hora });
      if (lista.length === quantidade) return lista;
    }
  }
  return lista;
}

export function rotuloCurto(data) {
  return `${DIAS_CURTOS[data.getDay()]} ${data.getDate()}`;
}

export function rotuloLongo(data) {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(data);
}

export function mesmoDia(a, b) {
  return a && b && chave(a) === chave(b);
}
