const express = require("express");
const router = express.Router();
const db = require("../database/db");


// Get settings
router.get("/", (req,res)=>{

    db.get(
        "SELECT * FROM settings LIMIT 1",
        [],
        (err,row)=>{

            if(err){
                res.json({error:err.message});
            }
            else{
                res.json(row || {});
            }

        }
    );

});


// Save settings
router.post("/", (req,res)=>{

    const data=req.body;


    db.get(
        "SELECT * FROM settings LIMIT 1",
        [],
        (err,row)=>{


            if(row){


                db.run(
                `UPDATE settings SET
                shopName=?,
                ownerName=?,
                address=?,
                mobile=?,
                gstNumber=?,
                invoicePrefix=?,
                footer=?,
                gstEnabled=?

                WHERE id=?`,

                [

                data.shopName,
                data.ownerName,
                data.address,
                data.mobile,
                data.gstNumber,
                data.invoicePrefix,
                data.footer,
                data.gstEnabled,
                row.id

                ],

                ()=>{

                    res.json({
                        message:"Settings Updated"
                    });

                });


            }
            else{


                db.run(
                `INSERT INTO settings
                (
                shopName,
                ownerName,
                address,
                mobile,
                gstNumber,
                invoicePrefix,
                footer,
                gstEnabled
                )

                VALUES(?,?,?,?,?,?,?,?)`,

                [

                data.shopName,
                data.ownerName,
                data.address,
                data.mobile,
                data.gstNumber,
                data.invoicePrefix,
                data.footer,
                data.gstEnabled

                ],

                ()=>{

                    res.json({
                        message:"Settings Saved"
                    });

                });


            }


        }
    );

});


module.exports = router;