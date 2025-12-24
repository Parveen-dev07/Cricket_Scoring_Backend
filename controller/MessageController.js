

import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

// ======================================================
// 1️⃣ GET ALL CHATS (Users + Groups) - CHAT LIST SCREEN
// ======================================================
export const getChatList = async (req, res) => {
  try {
    // Logged-in user id (from JWT middleware)
    const userId = req.user.id;
    // console.log("show userOd--->",userId);
    

    // 1. Find all conversations where user is a member
    const conversations = await Conversation.find({
      members: userId,
    })
      // Latest active chat first (WhatsApp behavior)
      .sort({ lastMessageAt: -1 })

      // Populate member details for UI
      .populate("members", "name avatar")

      // Convert mongoose docs → plain JS objects
      .lean();

    // 2. Build chat list for frontend
    const chatList = await Promise.all(
      conversations.map(async (conv) => {
        // Find last message of this conversation
        const lastMessage = await Message.findOne({
          conversation: conv._id,
        }).sort({ createdAt: -1 });

        let chatName = "";
        let chatAvatar = "";

        // GROUP CHAT
        if (conv.isGroup) {
          chatName = conv.name;
          chatAvatar = conv.avatar;
        } else {
          // ONE-TO-ONE CHAT
          const otherUser = conv.members.find(
            (m) => m._id.toString() !== userId
          );

          chatName = otherUser?.name;
          chatAvatar = otherUser?.avatar;
        }

        // Return clean object for frontend
        return {
          _id: conv._id,
          isGroup: conv.isGroup,
          name: chatName,
          avatar: chatAvatar,
          lastMessage: lastMessage?.text || "No messages yet",
          lastMessageTime: lastMessage?.createdAt,
        };
      })
    );

    res.status(200).json({
      success: true,
      chats: chatList,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ======================================================
// 2️⃣ CREATE CONVERSATION (1-to-1 OR GROUP)
// ======================================================
export const createConversation = async (req, res) => {
  try {
    const userId = req.user.id;
    const { receiverId, isGroup, name, members } = req.body;

    // ONE-TO-ONE CHAT
    if (!isGroup) {
      // Check if conversation already exists
      let conversation = await Conversation.findOne({
        isGroup: false,
        members: { $all: [userId, receiverId] },
      });

      if (conversation) {
        return res.status(200).json({
          success: true,
          conversationId: conversation._id,   
          message:"Already chat have"
        });
      }

      // Create new 1-to-1 conversation
      conversation = await Conversation.create({
        isGroup: false,
        members: [userId, receiverId],
        createdBy: userId,
      });

      return res.status(201).json({
        success: true,
        conversationId: conversation._id, 
        message:"Welcome to new chat"   
      });
    }

    // GROUP CHAT
    const conversation = await Conversation.create({
      isGroup: true,
      name,
      members: [...members, userId],
      admins: [userId],
      createdBy: userId,
    });

    res.status(201).json({
      success: true,
      conversationId: conversation._id,
      message:"Welcome in group"
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ======================================================
// 3️⃣ GET MESSAGES OF A CONVERSATION
// ======================================================
export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const messages = await Message.find({
      conversation: conversationId,
    })
      .populate("sender", "name avatar")
      .sort({ createdAt: 1 }); // oldest → newest

    res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ======================================================
// 4️⃣ SEND MESSAGE (API + SOCKET FRIENDLY)
// ======================================================
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { conversationId, text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    // Save message in DB
    const message = await Message.create({
      conversation: conversationId,
      sender: senderId,
      text,
    });

    // Update conversation last activity
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessageAt: new Date(),
    });

    // NOTE:
    // Socket emit happens AFTER this API
    // io.to(conversationId).emit("newMessage", message)

    res.status(201).json({
      success: true,
      message,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
