import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import session from "express-session"
import MongoStore from "connect-mongo"

const app = express();
const PORT = 5777;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json())

app.use(session({
    secret: "hellojonapologiesforthedeception",
    resave: false,
    saveUnitiliazed: false,
    store: MongoStore.create({mongoUrl: "mongodb://127.0.0.1:27017/"}),
    cookie: {
        http0nly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 13
    }
}))

mongoose.connect("mongodb://127.0.0.1:27017/").then(()=>{
    console.log("conectat la mongo");
}).catch((e)=>{
    console.log(e);
})

const userSchema = new mongoose.Schema({
    name: String,
    phone: String,
    mail: String,
    parola: String,
})

const userModel = new mongoose.model('users', userSchema);

app.post("/user-login", async (req, res) => {
    try {
        const user = await userModel.findOne({
            mail: req.body.mail
        });

        if (!user || user.parola != req.body.parola) {
            return res.status(401).send({message: 'Wrong input!!'});
        }

        req.session.userId = user._id;
        res.status(201).send({message: 'Logged in huzzah', name: user.name});
    } catch(e) {
        console.log(e);
        res.status(500).send();
    }

})

app.get("/me", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({message: "Not logged in :("});
    }

    const user = await userModel.findById(req.session.userId);

    if (!user) {
        return res.status(401).json({message: "Not logged in :("});
    }

    res.json({name: user.name, mail: user.mail});
})

app.post("/user-logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.json({message: "Logged out"});
    })
})

app.post("/user-post", async (req, res) => {
    try {
        userModel.create({
            name: req.body.name,
            phone: req.body.phone,
            mail: req.body.mail,
            parola: req.body.parola
        });
        res.status(201).send();
    } catch(e) {
        console.log(e);
        res.status(500).send({message: "err"});
    }

})

app.listen(PORT, () =>{
    console.log("merge");
})