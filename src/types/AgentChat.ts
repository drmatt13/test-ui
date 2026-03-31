export interface AgentConversation {
  id: string;
  title: string;
  lastUpdatedTimestamp: number;
  messages: {
    timestamp: number;
    sender: "user" | "agent";
    content: string;
    selection: string[]; // if agent asks user to select from options, we can store the options here. tbh this is a bit hacky, but it works for now
    flags: string[]; // tbh
  }[];
}

// caseId -> (conversationId -> AgentConversation)
export type CaseSessions = {
  [caseId: string]: {
    [conversationId: string]: AgentConversation;
  };
};

export interface S3FolderObject {
  message: AgentConversation;
  files: any[];
}

// folder structure
export type S3ChatStructure = {
  [userId: string]: {
    [caseId: string]: {
      [chatId: string]: {
        messages: S3FolderObject[];
      };
    };
  };
};
