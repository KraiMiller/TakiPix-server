require("dotenv").config();

const express = require("express");
const bcrypt = require("bcrypt");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");


const router = express.Router();


const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});


const prisma = new PrismaClient({
    adapter,
});



// =======================
// РЕГИСТРАЦИЯ
// =======================

router.post("/register", async (req, res) => {

    try {

        const {
            username,
            email,
            password
        } = req.body;



        if (!username || !email || !password) {

            return res.status(400).json({

                message: "Заполни все поля"

            });

        }



        const existingUser = await prisma.user.findUnique({

            where: {
                email
            }

        });



        if (existingUser) {

            return res.status(400).json({

                message: "Пользователь уже существует"

            });

        }



        const hashedPassword = await bcrypt.hash(
            password,
            10
        );



        const user = await prisma.user.create({

            data: {

                username,

                email,

                password: hashedPassword

            }

        });



        res.json({

            message: "Аккаунт создан",

            user: {

                id: user.id,

                username: user.username,

                email: user.email

            }

        });



    } catch(error) {


        console.log(error);


        res.status(500).json({

            message: "Ошибка сервера"

        });


    }

});






// =======================
// ВХОД
// =======================

router.post("/login", async (req, res) => {


    try {


        const {

            email,

            password

        } = req.body;



        if (!email || !password) {


            return res.status(400).json({

                message: "Заполни все поля"

            });


        }



        const user = await prisma.user.findUnique({

            where: {

                email

            }

        });



        if (!user) {


            return res.status(404).json({

                message: "Пользователь не найден"

            });


        }



        const passwordCheck = await bcrypt.compare(

            password,

            user.password

        );



        if (!passwordCheck) {


            return res.status(400).json({

                message: "Неверный пароль"

            });


        }



        res.json({

            message: "Вход выполнен",


            user: {

                id: user.id,

                username: user.username,

                email: user.email

            }


        });



    } catch(error) {


        console.log(error);


        res.status(500).json({

            message: "Ошибка сервера"

        });


    }


});




module.exports = router;