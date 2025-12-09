# Base Image
FROM node:18-alpine

# Çalışma dizinini oluştur
WORKDIR /app

# Paket dosyalarını kopyala
COPY package*.json ./

# Bağımlılıkları yükle
RUN npm install

# Tüm proje dosyalarını kopyala
COPY . .

# Vite varsayılan portu
EXPOSE 5173

# Uygulamayı başlat (Host erişimi için --host parametresi ile)
CMD ["npm", "run", "dev", "--", "--host"]
