import mongoose from "mongoose";

const CONNECTION_STATES = {
	0: "disconnected",
	1: "connected",
	2: "connecting",
	3: "disconnecting",
};

export const connectDB = async () => {
	try {
		if (!process.env.MONGODB_URI) {
			throw new Error("MONGODB_URI is not set");
		}

		if (mongoose.connection.readyState === 1) {
			return mongoose.connection;
		}

		const conn = await mongoose.connect(process.env.MONGODB_URI);
		console.log(`Connected to MongoDB ${conn.connection.host}`);
		return conn.connection;
	} catch (error) {
		console.log("Failed to connect to MongoDB", error);
		throw error;
	}
};

export const getDatabaseStatus = () => CONNECTION_STATES[mongoose.connection.readyState] || "unknown";

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;
