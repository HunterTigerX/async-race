# async-race
Default port is 3005, if your port is busy, change it at D:\JS RSS\7. Async Race\async-race-ts\webpack.dev.config.cjs  
Before running the app, use `npm install`.  
Then you have 2 options:   
1) run `npm run together`. The server will go live and the app will be available at http://localhost:3005. Your ports 3000 and 3005 needs to be open, or change them at `.\server\index.js` and `.\src\server.ts` for the server and at `.\webpack.dev.config.cjs` for the client.
2) run your own server at any available port, change the port at `.\webpack.dev.config.cjs` to the port of your server and run `npm run start`. The default port is 3005 which can be configured at `.\webpack.dev.config.cjs`.
2) run `npm run build`. The build will be generated to the `./dist` folder, then you can launch live server and open `./dist/index.html` file. If the folder will be empty after the message `webpack compiled successfully`, wait for a little bit, they will show up.    

If you have any question or if you find any bug, feel free to contact me.  
