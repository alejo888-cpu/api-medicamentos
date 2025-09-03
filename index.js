import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Conectado a MongoDB Atlas"))
    .catch(err => console.error("Error conectado a MongoDB:", err))

const medicamentoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    presentacion: { type: String, required: true }
});

const Medicamento = mongoose.model("Medicamento", medicamentoSchema)

app.get("/medicamentos/", async (req, res) => {
    const meds = await Medicamento.find();
    res.json(meds);
})

app.get("/medicamentos/:id", async (req, res) => {
    try {
        const medicamento = await Medicamento.findById(req.params.id)
        if (!medicamento) {
            return res.status(404).json({mensaje: "Medicamento no encontrado"})
        }
        res.json(medicamento)
    } catch (error) {
        res.status(400).json({mensaje: "ID inválido o error en la consulta"})
    }
})

app.post("/medicamentos/", async (req, res) => {
    const nuevo = new Medicamento(req.body)
    await nuevo.save()
    res.json(nuevo)
})

app.put("/medicamentos/:id", async (req, res) => {
    const actualizado = await Medicamento.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true}
    )
    res.json(actualizado)
})

app.delete ("/medicamentos/:id", async (req, res) => {
    await Medicamento.findByIdAndDelete(req.params.id)
    res.json({ mensaje: "Medicamento Eliminado"})
})

app.listen(process.env.PORT, () => {
    console.log(`Escuchando por el puerto http://localhost:${process.env.PORT}`)
})