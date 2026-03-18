import fsPromise from "node:fs/promises"

export default {
    async save(data) {
        await fsPromise.writeFile(process.cwd().concat("/data.json"), JSON.stringify(data))

        console.log("Arquivo salvo com sucesso!")

        return true
    }
}
