import {Router } from 'express'
import { bookifyAI } from '../controllers/bookifyai.controller.js'

 const huggingFaceRouter  =  Router()

huggingFaceRouter.post('/query',bookifyAI)

export default huggingFaceRouter
