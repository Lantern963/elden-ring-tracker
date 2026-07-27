import mongoose from 'mongoose';

const dbStartConnection = async () => {

    try{

        const connect = await mongoose.connect(process.env.MONGO_URI, {
            dbName: "elden-ring-tracker",
        });
        console.log(`Database connected: ${connect.connection.host} | ${connect.connection.id}`);

    }
    catch(err){
        console.error(err.message);
        process.exit(1); 
    }
};

const dbEndConnection = async () => {
    try{
        await mongoose.connection.close();
        console.log("Database disconnected");
    }
    catch(err){
        console.error(err.message);
        process.exit(1);
    }
};

export { dbStartConnection , dbEndConnection };