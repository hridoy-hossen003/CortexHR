import app from "./app"
const PORT = 8000
const main = async () => {
try {
    app.listen(PORT , ()=>{
     console.log(`server is running on port http://localhost:${PORT}/`);
    })
} catch (error) {
    console.error("Error starting on the server", error);
    process.exit(1);
}
}

main()