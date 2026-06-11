const express = require('express');
const app = express();

// Tu lógica de WhatsApp irá aquí...

// El endpoint para mantener vivo el servidor
app.get('/ping', (req, res) => {
    console.log("Ping recibido, manteniendo el bot despierto.");
    res.status(200).send('OK');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));