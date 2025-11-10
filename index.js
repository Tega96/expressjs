import express from 'express'
import { startups } from './data.js'

const app = express()
const PORT = 5000;



app.get('/api', (req, res) => {

    const { industry, country, continent} = req.query
    const filteredData = startups
    if (industry) {
        const industry = industry.filter(i => i.industry.toLowerCase() === industry.toLowerCase())
    } else if (country) {
        const country = country.filter(i => i.country.toLowerCase() === country.toLowerCase())
    } else if (continent) {
        const continent = continent.filter(i => i.continent.toLowerCase() === continent.toLowerCase())
    }
    


    res.json(filteredData)
})

app.listen(PORT, () => {
    console.log('Server is listening...')
})


