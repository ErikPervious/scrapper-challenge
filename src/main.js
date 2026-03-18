import collect from "./collect.js"
import repository from "./repository.js"

(async () => {
    try {
        const data = await collect()
        const save = await repository.save(data)

        console.log("Coleta finalizada")

        process.exit(0)

    } catch (error) {
        console.clear()
        console.log("Erro geral: ", error)
    }
})()
