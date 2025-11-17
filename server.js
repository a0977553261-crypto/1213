
const express=require('express');
const bodyParser=require('body-parser');
const session=require('express-session');
const {Pool}=require('pg');
const path=require('path');

const DATABASE_URL=process.env.DATABASE_URL;
if(!DATABASE_URL){ console.error("Missing DATABASE_URL"); process.exit(1); }

const pool=new Pool({connectionString:DATABASE_URL, ssl:{rejectUnauthorized:false}});

const app=express();
app.use(bodyParser.json());
app.use(session({secret:"abc",resave:false,saveUninitialized:true}));

app.use('/',express.static(path.join(__dirname,'public')));

app.get('/api/test',async(req,res)=>{
  try{
    const r=await pool.query("SELECT NOW()");
    res.json({ok:true, time:r.rows[0].now});
  }catch(e){res.json({ok:false,error:e.message});}
});

const port=process.env.PORT||3000;
app.listen(port,()=>console.log("Running on "+port));
