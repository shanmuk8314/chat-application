import User from "../models/user.model.js"

export const getUsersForSidebar = async(req,res) => {
    try {
        const loggedInUserId  = req.user.id;
        const fliteredUse= await User.find({_id : {$ne : loggedInUserId}}).select("-password");//Get all users except the currently logged-in user, and exclude their password fields from the results.

   res.status(200).json(fliteredUse)     
    } catch (error) {
        console.log("Error in getUsersForSidebar",error.message)
        res.status(500).json({error : "Internal server error "})
    }
}

export const getMessages = async(req,res)=>{
    
    try {
        const {id: userToChatId} = req.params;
        const myId = req.user._id;
        const messages = await Message.find({
            $or:[{
            senderId : myId, recerverId : userToChatId},
            {senderId : userToChatId, recerverId : myId}
        ]
        })


        res.status(200).json(message)

    } catch (error) {console.log("Error in the getMessages controller ",error.message)
        res.status(500).json({ message: "Internal Server Error" });
        
    }
    
}

export const sendMessage = async (req,res) =>{
    try{
        const {text , image} = req.body ;
        const {id : reciverId } = req.params;
        const senderId = req.user_id;
        

    }
    catch (error) {}
}