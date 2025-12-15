
FROM node:22

#set working directory inside conatianer
WORKDIR /new-prisma

#copy package.json & package-lock.json first
COPY package*.json ./

RUN npm install

#copy rest of the app
COPY . .

#expose the port 
EXPOSE 3000

#run prisma generate (imp!)
RUN npx prisma generate

#start the app
CMD ["node", "server.js"]