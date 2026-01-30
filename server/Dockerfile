# Image Node.js
FROM node:18-alpine

# Définir le dossier de travail
WORKDIR /app

# Copier les fichiers
COPY package.json ./
COPY package-lock.json ./
RUN npm install

# Copier tout le code
COPY . .

# Exposer le port
EXPOSE 5000

# Commande pour lancer l'app
CMD ["node", "server.js"]
