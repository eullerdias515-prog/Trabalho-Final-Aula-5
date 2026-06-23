const express=require('express');
const app=express();
const agendamentosRoutes=require('./routes/agendamentos.routes');
app.use(express.json());
app.use('/',agendamentosRoutes);
module.exports=app;
