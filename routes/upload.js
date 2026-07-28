const express = require("express");
const multer = require("multer");


const router = express.Router();





const storage = multer.diskStorage({


    destination:(req,file,cb)=>{


        cb(null,"uploads");


    },



    filename:(req,file,cb)=>{


        const name =
        Date.now()+"-"+file.originalname;



        cb(null,name);


    }


});





const upload = multer({

    storage

});






router.post(

"/avatar",

upload.single("avatar"),


(req,res)=>{


    try{


        if(!req.file){


            return res.status(400).json({

                message:"Файл не найден"

            });


        }




        res.json({

            url:
            "/uploads/"+req.file.filename

        });



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:"Ошибка загрузки"

        });


    }


}



);






module.exports = router;