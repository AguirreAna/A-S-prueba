import mongoose from "mongoose";

const mensajeSchema = new mongoose.Schema(
  {
    conversationId: {
      type: String,
      required: true,
      index: true
    },
    senderId: {
      type: Number,
      required: true,
      index: true
    },
    receiverId: {
      type: Number,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ["TEXT", "IMAGE", "AUDIO", "LOCATION"],
      default: "TEXT"
    },
    content: {
      type: String,
      default: ""
    },
    file: {
      url: { type: String },
      name: { type: String },
      mimeType: { type: String },
      size: { type: Number }
    },
    location: {
      latitude: { type: Number },
      longitude: { type: Number },
      address: { type: String }
    },
    read: {
      type: Boolean,
      default: false
    },
    deleted: {
      type: Boolean,
      default: false
    },
    deletedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Índices para optimizar consultas de chat por conversación y orden cronológico
mensajeSchema.index({ conversationId: 1, createdAt: 1 });

export const MensajeMongo = mongoose.models.Mensaje || mongoose.model("Mensaje", mensajeSchema);

export default MensajeMongo;
