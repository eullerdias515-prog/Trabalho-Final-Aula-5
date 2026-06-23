const agendamentos=[{id:1,pet_id:1,servico_id:1,data:'2026-06-20'}];
const listar=(req,res)=>res.json([{id:1,pet:'Rex',servico:'Banho',data:'2026-06-20'}]);
const criar=(req,res)=>{const {pet_id,servico_id,data}=req.body;if(!pet_id||!servico_id)return res.status(400).json({mensagem:'Pet e Serviço são obrigatórios'});const novo={id:agendamentos.length+1,pet_id,servico_id,data};agendamentos.push(novo);res.status(201).json(novo);};
const listarPorPet=(req,res)=>res.json(agendamentos.filter(a=>a.pet_id===Number(req.params.id)));
module.exports={listar,criar,listarPorPet};
