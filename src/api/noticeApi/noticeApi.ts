import { RecipientResponse, NoticeFormProps } from "../../types";
import { api, Tag } from "../api";

export const noticeApi = api.injectEndpoints({
  endpoints: (builder) => ({
    addNotice: builder.mutation<{ message: string }, NoticeFormProps>({
      query: (payload) => ({
        url: "/notices",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [Tag.NOTICES, Tag.PENDING_NOTICES],
    }),
    getNoticeRecipientList: builder.query<RecipientResponse, void>({
      query: () => ({
        url: "/notices/recipients/list",
      }),
      providesTags: (result) =>
        result?.noticeRecipients?.map(({ id }) => {
          return { type: Tag.NOTICE_RECIPIENT_LIST, id };
        }) || [{ type: Tag.NOTICE_RECIPIENT_LIST }],
    }),
  }),
});

export const { useLazyGetNoticeRecipientListQuery, useAddNoticeMutation } =
  noticeApi;
