const express = require("express");
const cors = require("cors");



const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const userRoutes = require("./routes/users");
const settingsRoutes = require("./routes/settings");
const notificationRoutes = require("./routes/notifications");
const uploadRoutes = require("./routes/upload");



const app = express();





// Middleware

app.use(cors());


app.use(
    express.json()
);




// Статические файлы (аватары)

app.use(

    "/uploads",

    express.static("uploads")

);





// Роуты авторизации

app.use(

    "/auth",

    authRoutes

);





// Роуты чатов

app.use(

    "/chat",

    chatRoutes

);





// Роуты пользователей

app.use(

    "/users",

    userRoutes

);





// Роуты настроек

app.use(

    "/settings",

    settingsRoutes

);





// Роуты уведомлений

app.use(

    "/notifications",

    notificationRoutes

);





// Загрузка файлов

app.use(

    "/upload",

    uploadRoutes

);







// Проверка сервера

app.get("/", (req,res)=>{


    res.json({

        message:
        "TakiPix server работает 🚀",

        status:
        "online"

    });


});








// Обработка неизвестных маршрутов

app.use((req,res)=>{


    res.status(404).json({

        message:
        "Маршрут не найден"

    });


});








// Ошибки сервера

app.use((err,req,res,next)=>{


    console.log(err);



    res.status(500).json({

        message:
        "Ошибка сервера"

    });


});








// Запуск сервера

const PORT =
process.env.PORT || 3000;



app.listen(

    PORT,

    "0.0.0.0",

    ()=>{


        console.log(

            `TakiPix server запущен на порту ${PORT}`

        );


    }

);