const el = id => document.getElementById(id);
el('posicion').oninput = () => {el('valor').value = el('posicion').value;};
async function cargar(){
  try{
    const response = await fetch('/api/talleres/1/resultados');
    if(!response.ok) throw Error();
    const filas = await response.json();
    el('filas').replaceChildren(...filas.map(({alias,inicio,cierre})=>{
      const row=document.createElement('tr');
      for(const valor of [alias,inicio,cierre]) row.insertCell().textContent=valor ?? 'Pendiente';
      return row;
    }));
    el('aviso').textContent='';
  }catch{el('aviso').textContent='No se pudo consultar MySQL. Intenta actualizar.';}
}
el('form').onsubmit=async event=>{
  event.preventDefault();
  const body={alias:el('alias').value.trim(),momento:el('momento').value,posicion:Number(el('posicion').value)};
  try{
    const response=await fetch('/api/talleres/1/respuestas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!response.ok) throw Error();
    el('estado').textContent='Respuesta guardada en MySQL.';
    await cargar();
  }catch{el('estado').textContent='No se pudo guardar. Revisa la conexión y vuelve a intentar.';}
};
el('actualizar').onclick=cargar;
cargar();
