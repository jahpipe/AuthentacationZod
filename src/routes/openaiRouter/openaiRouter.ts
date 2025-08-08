import express from "express";
import { askAI } from "../../Ai/openaiController/openaiController";

const router = express()

router.post('/ask', askAI)


export default router