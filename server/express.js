import express from "express";import bodyParser from "body-parser";import cookieParser from "cookie-parser";import compress from "compression";import cors from "cors";import helmet from "helmet";import path from "path";import {fileURLToPath} from "url";import fs from "fs";
import userRoutes from "./routes/user.routes.js";import authRoutes from "./routes/auth.routes.js";import contactRoutes from "./routes/contact.routes.js";import projectRoutes from "./routes/project.routes.js";import qualificationRoutes from "./routes/qualification.routes.js";
const app=express();
app.use(bodyParser.json());app.use(bodyParser.urlencoded({extended:true}));app.use(cookieParser());app.use(compress());app.use(helmet());app.use(cors());
app.use('/api/auth',authRoutes);app.use('/api',userRoutes);app.use('/api/contacts',contactRoutes);app.use('/api/projects',projectRoutes);app.use('/api/qualifications',qualificationRoutes);
app.get('/api/health',(req,res)=>{res.json({ok:true});});
const clientDist=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','client','dist');
if(fs.existsSync(clientDist)){app.use(express.static(clientDist));app.get(/^(?!\/api\/).*/,(req,res)=>{res.sendFile(path.join(clientDist,'index.html'));});}
app.use((err,req,res,next)=>{if(err.name==="UnauthorizedError"){res.status(401).json({error:err.name+": "+err.message});}else if(err){res.status(400).json({error:err.name+": "+err.message});console.log(err);}});
export default app;
