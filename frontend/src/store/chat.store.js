import { create } from "zustand";


const useChatStore = create((set) => ({

  activeConversationId: null,

  activeChatBrandId: null,


  setActiveConversation: (
    conversationId,
    brandId
  ) => {

    set({

      activeConversationId: conversationId,

      activeChatBrandId: brandId,

    });

  },


  clearActiveConversation: () => {

    set({

      activeConversationId: null,

      activeChatBrandId: null,

    });

  },

}));


export default useChatStore;