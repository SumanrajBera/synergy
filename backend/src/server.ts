if (process.env.NODE_ENV !== "production") {
    const dotenv = await import("dotenv");
    dotenv.config();
}

const { configEnv } = await import("./config/configurations.js");
const { connectToDB } = await import("./config/db.config.js");
const { app } = await import("./app.js");

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectToDB()
        app.listen(PORT, () => {
            console.log("Server is running on PORT:", PORT)
        })

    } catch (err: unknown) {
        console.error("Something Went Wrong While Starting the server", err)
        process.exit(1)
    }
}

startServer()