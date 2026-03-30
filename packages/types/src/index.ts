export type AgentRole = "admin" | "agent"

export type Agent = {
    id: string
    name: string
    email: string
    passwordHash: string
    role: AgentRole
    createdAt: Date
}

export type WASessionStatus = "connected" | "disconnected" | "qr_needed"

export type WASession = {
    id: string
    name: string
    phoneNumber: string
    status: WASessionStatus
    createdAt: Date
}

export type Contact = {
    id: string
    jid: string
    name: string | null
    phone: string
    createdAt: Date
}

export type ConversationStatus = "open" | "assigned" | "resolved"

export type Conversation = {
    id: string
    contactId: string
    sessionId: string
    agentId: string | null
    status: ConversationStatus
    createdAt: Date
    updatedAt: Date
}

export type MessageType = "text" | "image" | "video" | "document" | "audio" | "location" | "sticker" | "contact" | "quoted" | "system" | "unknown"

export type MessageDirection = "in" | "out"

export type Message = {
    id: string
    conversationId: string
    type: MessageType
    content: string,
    direction: MessageDirection
    reactTo: string | null,
    quotedTo: string | null,
    createdAt: Date
}