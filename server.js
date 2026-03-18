const express = require('express');
const cors = require('cors');
const dns = require('dns');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Ultra OSINT Backend Running 🚀');
});

// WHOIS
app.post('/api/whois', (req, res) => {
    res.json({
        registrar: "Example Registrar",
        country: "Unknown",
        created: "2020-01-01"
    });
});

// DNS
app.post('/api/dns', (req, res) => {
    const { target } = req.body;

    dns.lookup(target, (err, address) => {
        if (err) return res.json({ ip: "Not Found" });
        res.json({ ip: address });
    });
});

// IP
app.post('/api/ip', (req, res) => {
    const { target } = req.body;

    dns.lookup(target, (err, address) => {
        if (err) return res.json({ ip: "Not Found" });

        res.json({
            ip: address,
            version: address.includes(":") ? "IPv6" : "IPv4"
        });
    });
});

// DORKS
app.post('/api/dorks', (req, res) => {
    const { target } = req.body;

    res.json({
        dorks: [
            `site:${target}`,
            `site:${target} filetype:pdf`,
            `site:${target} intitle:"index of"`,
            `site:${target} inurl:login`
        ]
    });
});

// USERNAME
app.post('/api/username', (req, res) => {
    const { target } = req.body;

    res.json({
        profiles: [
            `https://instagram.com/${target}`,
            `https://github.com/${target}`,
            `https://twitter.com/${target}`
        ]
    });
});

// PHONE
app.post('/api/phone', (req, res) => {
    const { target } = req.body;

    res.json({
        number: target,
        country: "India",
        carrier: "Unknown"
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});