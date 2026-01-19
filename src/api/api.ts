import { createApi, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import type { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

export enum Tag {
  LEAVE_POLICIES = "LeavePolicies",
  MY_LEAVE_POLICIES = "MyLeavePolicies",
  CLASSES = "Classes",
  CLASS_TEACHERS = "ClassTeachers",
  STUDENTS = "Students",
  NOTICES = "Notices",
  NOTICE_RECIPIENT_LIST = "NoticeRecipientList",
  NOTICE_RECIPIENTS = "NoticeRecipients",
  STAFFS = "Staffs",
  DASHBOARD = "Dashboard",
  LEAVE_HISTORY = "LeaveHistory",
  PENDING_LEAVES = "PendingLeaves",
  LEAVE_ELIGIBLE_USERS = "LeaveEligibleUsers",
  LEAVE_POLICY_USERS = "LeavePolicyUsers",
  ROLES = "Roles",
  PERMISSIONS = "Permissions",
  MY_PERMISSIONS = "MyPermissions",
  ROLE_USERS = "RoleUsers",
  ROLE_PERMISSIONS = "RolePermissions",
  SECTIONS = "Sections",
  DEPARTMENTS = "Departments",
  PENDING_NOTICES = "PendingNotices",
}

type FakeDatabase = {
  notices: { id: number; title: string; content: string }[];
  recipients: { id: number; name: string }[];
};

const db: FakeDatabase = {
  notices: [{ id: 1, title: "Hello", content: "This is a notice" }],
  recipients: [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ],
};

// Fake base query
const fakeBaseQuery: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError
> = async ({ url, method, body }) => {
  console.log(`Fake request: ${method} ${url}`, body);

  // simulate delay
  await new Promise((res) => setTimeout(res, 200));

  // simple mock routing
  if (url === "/notices" && method === "POST") {
    db.notices.push({ id: db.notices.length + 1, ...body });
    return { data: { message: "Notice added!" } };
  }

  if (url === "/notices/recipients/list" && method === "GET") {
    return { data: { noticeRecipients: db.recipients } };
  }

  return { error: { status: 404, data: "Not Found" } };
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: fakeBaseQuery,
  tagTypes: Object.values(Tag),
  endpoints: () => ({}), // endpoints will be injected later
});
