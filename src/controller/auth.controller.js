import { clerkClient } from "@clerk/express";
import { User } from "../models/user.model.js";

export const authCallback = async (req, res, next) => {
	try {
		const clerkId = req.auth?.userId;

		if (!clerkId) {
			return res.status(401).json({ message: "Unauthorized - you must be logged in" });
		}

		const currentUser = await clerkClient.users.getUser(clerkId);
		const fullName =
			`${currentUser.firstName || ""} ${currentUser.lastName || ""}`.trim() ||
			currentUser.username ||
			currentUser.primaryEmailAddress?.emailAddress ||
			"Unknown User";

		await User.findOneAndUpdate(
			{ clerkId },
			{
				$set: {
					clerkId,
					fullName,
					imageUrl: currentUser.imageUrl || "https://www.gravatar.com/avatar?d=mp",
				},
			},
			{ upsert: true, new: true, setDefaultsOnInsert: true }
		);

		res.status(200).json({ success: true });
	} catch (error) {
		console.log("Error in auth callback", error);
		next(error);
	}
};
