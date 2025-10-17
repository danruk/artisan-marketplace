# 1. Use Node.js base image
FROM node:22-alpine


# 2. Set working directory
WORKDIR /app

# 3. Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# 4. Copy the rest of the project
COPY . .

# 5. Build the Next.js app
RUN npm run build

# 6. Expose the port (Next.js default is 3000)
EXPOSE 3000

# 7. Start the production server
CMD ["npm", "start"]


#BUILD DOCKER IMAGE
#docker build -t artisan-marketplace .

#TO LAUNCH
#docker run -p 3000:4173 artisan-marketplace

#STOP CONTAINER RUNNING
#docker stop artisan-container

#DELETE THE CONTAINER TO THEM START A NEW ONE
#docker rm artisan-container

#TO CHECK IF THERE ARE ANY CONTAINERS RUNNING 
#docker ps





