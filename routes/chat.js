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





// ===============================
// Получить чаты пользователя
// GET /chat/user/:userId
// ===============================

router.get("/user/:userId", async (req, res) => {

    try {


        const chats = await prisma.chat.findMany({

            where: {

                members: {

                    some: {

                        userId: req.params.userId

                    }

                }

            },


            include: {

                members: {

                    include: {

                        user: {

                            select: {

                                id:true,
                                username:true,
                                avatar:true

                            }

                        }

                    }

                },


                messages: {

                    orderBy: {

                        createdAt:"desc"

                    },

                    take:1

                }

            }

        });



        res.json(chats);



    } catch(error) {


        console.log(error);


        res.status(500).json({

            message:"Ошибка сервера"

        });


    }

});








// ===============================
// Получить всех пользователей
// GET /chat/users/:userId
// ===============================

router.get("/users/:userId", async(req,res)=>{


    try{


        const users = await prisma.user.findMany({

            where:{

                id:{

                    not:req.params.userId

                }

            },


            select:{

                id:true,

                username:true,

                avatar:true,

                email:true

            }

        });



        res.json(users);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка сервера"

        });


    }


});








// ===============================
// Создать чат
// POST /chat/create
// ===============================

router.post("/create", async(req,res)=>{


    try{


        const {

            userId,

            targetUserId

        } = req.body;





        const existingChat = await prisma.chat.findFirst({

            where:{

                members:{

                    every:{

                        userId:{

                            in:[

                                userId,

                                targetUserId

                            ]

                        }

                    }

                }

            }

        });



        if(existingChat){


            return res.json(existingChat);


        }





        const chat = await prisma.chat.create({

            data:{


                members:{

                    create:[

                        {

                            userId

                        },


                        {

                            userId:targetUserId

                        }

                    ]

                }


            },


            include:{

                members:true

            }

        });





        res.json(chat);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка создания чата"

        });


    }


});









// ===============================
// Получить сообщения
// GET /chat/:id/messages
// ===============================

router.get("/:id/messages", async(req,res)=>{


    try{


        const messages = await prisma.message.findMany({

            where:{

                chatId:req.params.id

            },


            include:{

                sender:{

                    select:{

                        id:true,

                        username:true

                    }

                }

            },


            orderBy:{

                createdAt:"asc"

            }

        });



        res.json(messages);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка сервера"

        });


    }


});









// ===============================
// Отправить сообщение
// POST /chat/:id/messages
// ===============================

router.post("/:id/messages", async(req,res)=>{


    try{


        const {

            text,

            senderId

        } = req.body;





        const message = await prisma.message.create({

            data:{


                text,

                senderId,

                chatId:req.params.id


            }

        });





        res.json(message);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка отправки"

        });


    }


});






module.exports = router;