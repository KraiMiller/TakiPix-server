require("dotenv").config();

const express = require("express");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");


const router = express.Router();



const adapter = new PrismaPg({

    connectionString: process.env.DATABASE_URL,

});


const prisma = new PrismaClient({

    adapter,

});





// Получить настройки

router.get("/:userId", async(req,res)=>{


    try{


        let settings = await prisma.settings.findUnique({

            where:{

                userId:req.params.userId

            }

        });



        if(!settings){


            settings = await prisma.settings.create({

                data:{

                    userId:req.params.userId

                }

            });


        }



        res.json(settings);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка"

        });


    }


});








// Изменить настройки

router.patch("/:userId", async(req,res)=>{


    try{


        const settings = await prisma.settings.update({

            where:{

                userId:req.params.userId

            },


            data:req.body

        });



        res.json(settings);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка"

        });


    }


});




module.exports = router;