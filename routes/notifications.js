require("dotenv").config();

const express = require("express");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");


const router = express.Router();


const adapter = new PrismaPg({

    connectionString:process.env.DATABASE_URL

});


const prisma = new PrismaClient({

    adapter

});





// Получить уведомления

router.get("/:userId", async(req,res)=>{


    try{


        const notifications = await prisma.notification.findMany({

            where:{

                userId:req.params.userId

            },


            orderBy:{

                createdAt:"desc"

            }

        });



        res.json(notifications);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка"

        });


    }


});





// Прочитать уведомление

router.patch("/:id", async(req,res)=>{


    try{


        const notification = await prisma.notification.update({

            where:{

                id:req.params.id

            },


            data:{

                read:true

            }

        });



        res.json(notification);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка"

        });


    }


});





module.exports = router;