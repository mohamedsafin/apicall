export default function handler(req, res) {

    const username = "safin"
    const password = "123"

    if (req.method === "POST") {

        const { username: user, password: pass } = req.body

        if (user === username && pass === password) {
            res.status(200).json(true)
        } else {
            res.status(200).json(false)
        }

    } else {
        res.status(405).send("Method not allowed")
    }

}