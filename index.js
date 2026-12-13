const express = require('express');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>File Metadata Microservice</title>
      </head>
      <body>
        <h2>API Project: File Metadata Microservice</h2>
        <form enctype="multipart/form-data" method="POST" action="/api/fileanalyse">
          <input id="input_field" type="file" name="upfile">
          <input id="button" type="submit" value="Upload">
        </form>
      </body>
    </html>
  `);
});

app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port);
});
