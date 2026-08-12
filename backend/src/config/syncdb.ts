import dbConnection, { connectToDB } from "./db"

const syncdb=async ()=>{
    try{
        await connectToDB();
        await dbConnection.sync();
        console.log("Database synced!");
    }catch(err){
        console.log("Database synchorize error:",err)
    }
}

export default syncdb;