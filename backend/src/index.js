import app from "./server.js";
import connection from "./database.js";

const startServer = async () => {
    try {
        await connection();

        app.listen(app.get('port'), () => {
            console.log(`Server running on port: ${app.get('port')}`);
        });
    } catch (error) {
        console.error("Error starting server:", error);
        process.exit(1);
    }
};

startServer();

