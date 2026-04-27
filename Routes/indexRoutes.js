const express = require('express');
const router = express.Router();
const Sales = require('../model/sales');

//sales page
router.get('/sales',(req, res)=>{
    res.render('index')
})

router.post('/sales', async(req, res)=>{
   try {
    const {prouduct,quantity,customerName,paymentMethod} =req.body;
    let noItem = await Sales.findOne()
    if(noItem) {
      return res.render('sale', {error:"Item is not in stock"})  
    }
    const addSale = new Sale({
        product,
        quantity,
        customername,
        paymentmethod,
    })
    console.log(addSale)
    await addSale.save();
    res.redirect('/dashboard')
   } catch (error) {
    console.error(error)
    res.render('sale', {error:error.message})
   }
})