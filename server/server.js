// server.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import bodyParser from 'body-parser';
import csrf from 'csurf';

const app = express();
const PORT = 5000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(cookieParser());
app.use(bodyParser.json());

const csrfProtection = csrf({ cookie: true });

app.get('/api/csrf-token', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

app.post('/api/change-password',csrfProtection, (req, res) => {
  const { oldPassword, newPassword } = req.body;
  res.send("Auth modifié avec succès ! Houssam FERICHA");

  if (oldPassword === 'admin123') {
    console.log(`Mot de passe changé en : ${newPassword}`);
    return res.json({ message: 'Mot de passe mis à jour avec succès.' });
  } else {
    return res.status(400).json({ error: 'Ancien mot de passe incorrect.' });
  }
});

app.listen(PORT, () => {
  console.log(`🟢 Serveur en écoute sur http://localhost:${PORT}`);
});
