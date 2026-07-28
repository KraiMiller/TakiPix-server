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





// Получить профиль пользователя

router.get("/:id", async(req,res)=>{


    try{


        const user = await prisma.user.findUnique({

            where:{

                id:req.params.id

            },


            select:{


                id:true,

                username:true,

                email:true,

                avatar:true,

                bio:true,

                online:true,

                lastSeen:true


            }

        });



        res.json(user);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка сервера"

        });


    }


});









// Обновить профиль

router.patch("/:id", async(req,res)=>{


    try{


        const {


            username,

            bio,

            avatar,

            online


        } = req.body;





        const user = await prisma.user.update({

            where:{


                id:req.params.id


            },


            data:{


                ...(username !== undefined && {

                    username

                }),



                ...(bio !== undefined && {

                    bio

                }),



                ...(avatar !== undefined && {

                    avatar

                }),




                ...(online !== undefined && {

                    online,

                    lastSeen:new Date()

                })



            }


        });




        res.json(user);



    }catch(error){


        console.log(error);



        res.status(500).json({

            message:"Ошибка обновления"

        });


    }


});






module.exports = router;