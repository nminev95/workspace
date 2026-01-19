import { z } from "zod";

export type NameIdType<T = string | number> = {
  name: string;
  id: T;
};

export const NameValueSchema = z.object({
  name: z.string(),
  id: z.string(),
});

export const RecipientDetailSchema = z.object({
  id: z.number(),
  name: z.string(),
  roleId: z.number(),
  primaryDependents: z.object({
    name: z.string(),
    list: z.union([z.array(NameValueSchema), z.array(z.never())]),
  }),
});

export const NoticeFormSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    status: z.number().min(1, "Status is required"),
    recipientType: z.enum(["EV", "SP"]),
    recipientRole: z.number().optional(),
    firstField: z.union([z.number(), z.string()]).optional(),
  })
  .superRefine((value, ctx) => {
    const { recipientType, recipientRole } = value;
    if (recipientType === "SP") {
      if (!recipientRole) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Role is required",
          path: ["recipientRole"],
        });
      }
    }
  });

export const NoticeRecipientSchema = z.object({
  roleId: z.number().min(1, "Role is required"),
  primaryDependentName: z.string().min(1, "Name is required"),
  primaryDependentSelect: z.string().min(1, "Select statement is required"),
});

export type Section = {
  [key: number]: NameIdType[];
};

export type Notice = {
  id: number;
  title: string;
  description?: string;
  author: string;
  statusId: number;
  status: string;
  authorId: number; //needed for checking delete/edit action
  createdDate: Date;
  updatedDate: Date;
  reviewerName: string;
  reviewedDate: Date;
  whoHasAccess: string;
};

export type NoticeFormProps = z.infer<typeof NoticeFormSchema>;

export type NoticeDetailProps = NoticeFormProps & {
  id: number;
  author: string;
  createdDate: Date;
};

export type RecipientListData = z.infer<typeof RecipientDetailSchema>[];

export type RecipientResponse = {
  noticeRecipients: RecipientListData;
};
export type NoticeFormPropsWithId = NoticeFormProps & { id: string };

export type NoticeData = {
  notices: Notice[];
};

export type ReviewNotice = {
  id: number;
  status: number;
};

export type NoticeRecipient = z.infer<typeof NoticeRecipientSchema>;
export type NoticeRecipientWithId = NoticeRecipient & { id: number };
export type NoticeRecipientWithIdAndRoleName = NoticeRecipient & {
  id: number;
  roleName: string;
};
export type RecipientData = {
  noticeRecipients: NoticeRecipientWithIdAndRoleName[];
};
