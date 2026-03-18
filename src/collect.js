import { chromium } from "playwright"

export default async function collect() {
    console.log("Iniciando coleta...")

    const browser = await chromium.launch({ headless: false }) // vê o browser rodando

    const page = await browser.newPage()

    await page.goto("https://books.toscrape.com")

    const romanceLink = await page.locator("text=Romance")

    console.log("Mudando para categoria Romance")

    await romanceLink.click()

    let data = await page.$$eval("section ol li", elements => elements.map((li) => {
        let title = li.querySelector("h3 a").getAttribute("title")
        let price = li.querySelector("p.price_color")?.textContent
        let link = li.querySelector("h3 a").href

        const book = {
            title,
            price: Number(price?.replace(/£/g, '') ?? '0'),
            link
        }

        console.log("Livro ".concat(book.title, " coletado"))

        return book
    }))

    await page.close()
    await browser.close()

    const filtered = data.filter(b => b.price > 20 && b.price < 80)

    const data_with_stock = await addStock(filtered)

    return data_with_stock
}

async function addStock(data) {
    console.log("Coletando disponibilidade dos livros...")

    const browser = await chromium.launch({ headless: false }) // vê o browser rodando

    const data_with_stock = []

    let detail_page = await browser.newPage()

    for (const b of data) {
        await detail_page.goto(b.link)

        let availability = await detail_page.locator("p.availability").first().textContent()

        let availabilityNumber = availability.trim().replace(/\D/g, '')

        console.log("Disponibilidade do livro ".concat(b.title, " coletada: ").concat(availabilityNumber))

        data_with_stock.push({
            ...b,
            availability: Number(availabilityNumber)
        })
    }

    await detail_page.close()

    return data_with_stock
}
