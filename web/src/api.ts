export interface Health {
  status: string
  database: string
  time: string
}

export interface Announcement {
  content: string
}

export interface NotificationTip {
  content: string
}

export interface SessionSummary {
  status: string
  message: string
  accountCount: number
  configuredAccounts: number
  verifiedAccounts: number
}

export interface Account {
  id: number
  name: string
  cookiePreview: string
  hasCookie: boolean
  status: string
  note: string
  createdAt: string
  updatedAt: string
}

export interface AccountInput {
  name: string
  cookie: string
  note: string
}

export interface AccountExportItem {
  name: string
  cookie: string
  note: string
}

export interface AccountBatchExportInput {
  accountIds: number[]
}

export interface AccountBatchExportResponse {
  version: number
  exportedAt: string
  accounts: AccountExportItem[]
}

export interface AccountImportInput {
  accounts: AccountExportItem[]
}

export interface AccountImportResponse {
  imported: number
  accounts: Account[]
}

export interface AccountCookieResponse {
  accountId: number
  cookie: string
  cookiePreview: string
}

export interface QRLoginStartResponse {
  ok: boolean
  loginUrl: string
  qrcodeKey: string
  qrImageDataUrl: string
  expiresInSeconds: number
  nextAction: string
}

export interface QRLoginPollInput {
  qrcodeKey: string
}

export interface UserSession {
  uid: number
  username: string
}

export interface QRLoginPollResponse {
  ok: boolean
  status: string
  message: string
  code?: number
  username?: string
  token?: string
  user?: UserSession
  expiresAt?: string
  account?: Account
}

export interface AccountVerifyResponse {
  ok: boolean
  loggedIn: boolean
  accountId: number
  username?: string
  message: string
  account?: Account
}

export interface UserAuthResponse {
  token?: string
  expiresAt: string
  user?: UserSession
}

export interface Notification {
  id: number
  name: string
  provider: string
  config: Record<string, string>
  enabled: boolean
  lastTestStatus: string
  lastTestMessage: string
  lastTestedAt: string
  createdAt: string
  updatedAt: string
}

export interface NotificationInput {
  name: string
  provider: string
  config: Record<string, string>
}

export interface ProxyGroup {
  id: number
  name: string
  type: string
  apiProvider: string
  apiConfig: Record<string, string>
  lastPullStatus: string
  lastPullMessage: string
  lastPulledAt: string
  lastTestStatus: string
  lastTestMessage: string
  lastTestedAt: string
  nodeCount: number
  availableNodeCount: number
  inUse: boolean
  createdAt: string
  updatedAt: string
}

export interface ProxyGroupInput {
  name: string
  type: string
  apiProvider: string
  apiConfig: Record<string, string>
}

export interface ProxyNode {
  id: number
  groupId: number
  name: string
  protocol: string
  host: string
  port: number
  username: string
  password: string
  source: string
  lastTestStatus: string
  lastTestMessage: string
  lastTestLatencyMillis: number
  lastTestIpLocation: string
  lastTestedAt: string
  createdAt: string
  updatedAt: string
}

export interface ProxyNodeInput {
  name: string
  protocol: string
  host: string
  port: number
  username: string
  password: string
}

export interface TicketProjectHistory {
  projectId: number
  projectName: string
  venueName: string
  venueAddress: string
  startAt: string
  endAt: string
  updatedAt: string
}

export interface TicketProjectFetchInput {
  projectInput: string
  accountId: number
}

export interface TicketAccountContextInput {
  projectInput: string
  accountId: number
}

export interface TicketAccountContext {
  projectId: number
  username: string
  phone: string
  buyers: TicketBuyer[]
  addresses: TicketAddress[]
}

export interface TicketProject {
  projectId: number
  projectName: string
  projectUrl: string
  username: string
  phone: string
  venueName: string
  venueAddress: string
  startAt: string
  endAt: string
  isHotProject: boolean
  hasETicket: boolean
  salesDates: string[]
  ticketOptions: TicketOption[]
  buyers: TicketBuyer[]
  addresses: TicketAddress[]
}

export interface TicketOption {
  value: string
  display: string
  projectId: number
  screenId: number
  skuId: number
  screenName: string
  ticketLevel: string
  price: number
  priceText: string
  saleStatus: string
  saleStart: string
  isHotProject: boolean
  linkId?: number
  clickable: boolean
}

export interface TicketBuyer {
  id?: number
  name: string
  personalId: string
  tel?: string
  raw?: Record<string, unknown>
}

export interface TicketAddress {
  id: number
  name: string
  phone: string
  prov: string
  city: string
  area: string
  addr: string
  fullAddress: string
  raw?: Record<string, unknown>
}

export interface Task {
  id: number
  name: string
  accountId: number
  accountName: string
  proxyGroupId: number
  proxyGroupName: string
  proxyMode: string
  superMode: boolean
  superModeBase: string
  projectId: number
  projectName: string
  screenId: number
  skuId: number
  sessionName: string
  ticketLevel: string
  ticketDisplay: string
  ticketPrice: number
  saleStart: string
  saleStatus: string
  linkId: number
  isHotProject: boolean
  taskMode: string
  durationMode: string
  selectedTickets: TicketOption[]
  rushDurationSeconds: number
  orderType: number
  payMoney: number
  buyerInfo: TicketBuyer[]
  buyer: string
  tel: string
  deliverInfo?: TicketAddress
  phone: string
  orderId: string
  paymentUrl: string
  paymentQrImageDataUrl: string
  lastCheckedAt: string
  timeSyncStrategy: string
  timeOffsetMillis: number
  timeSyncedAt: string
  quantity: number
  startAt: string
  endAt: string
  pollIntervalMillis: number
  rushPollIntervalMillis: number
  restockPollIntervalMillis: number
  status: string
  lastMessage: string
  createdAt: string
  updatedAt: string
}

export interface TaskInput {
  name: string
  accountId: number
  proxyGroupId: number
  proxyMode: string
  superMode: boolean
  superModeBase: string
  projectId: number
  projectName: string
  screenId: number
  skuId: number
  sessionName: string
  ticketLevel: string
  ticketDisplay: string
  ticketPrice: number
  saleStart: string
  saleStatus: string
  linkId: number
  isHotProject: boolean
  taskMode: string
  durationMode: string
  selectedTickets: TicketOption[]
  rushDurationSeconds: number
  orderType: number
  payMoney: number
  buyerInfo: TicketBuyer[]
  buyer: string
  tel: string
  deliverInfo?: TicketAddress
  phone: string
  timeSyncStrategy: string
  quantity: number
  startAt: string
  endAt: string
  pollIntervalMillis: number
  rushPollIntervalMillis: number
  restockPollIntervalMillis: number
}

export interface TaskLog {
  id: number
  taskId: number
  level: string
  message: string
  createdAt: string
  taskName: string
  accountName: string
  userName: string
}

export interface EventSnapshot {
  tasks: Task[]
  logs: TaskLog[]
  bwsTasks?: BWSTask[]
  bwsLogs?: BWSTaskLog[]
}

export interface BWSInfoInput {
  accountId: number
  year: string
  reserveDates: string
  reserveType: string
}

export interface BWSTicket {
  date: string
  ticketNo: string
  screenName: string
  skuName: string
  isVip: boolean
  raw?: Record<string, unknown>
}

export interface BWSItem {
  reserveId: number
  title: string
  date: string
  ticketNo: string
  reserveBeginTime: number
  nextReserveBeginTime: number
  effectiveReserveBeginTime: number
  actBeginTime: number
  actEndTime: number
  reserveLocation: string
  describeInfo: string
  state: number
  isVipTicket: boolean
  userIsVip: boolean
  isSecondPay: boolean
  reserved: boolean
  raw?: Record<string, unknown>
}

export interface BWSReservationInfo {
  year: string
  reserveDates: string
  reserveType: string
  tickets: BWSTicket[]
  items: BWSItem[]
  raw?: Record<string, unknown>
}

export interface BWSMyReservation {
  reserveId: number
  reserveNo: string
  title: string
  date: string
  actBeginTime: number
  actEndTime: number
  reserveLocation: string
  describeInfo: string
  status: string
  raw?: Record<string, unknown>
}

export interface BWSMyReservationList {
  year: string
  items: BWSMyReservation[]
  raw?: Record<string, unknown>
}

export interface BWSTask {
  id: number
  name: string
  accountId: number
  accountName: string
  proxyGroupId: number
  proxyGroupName: string
  proxyMode: string
  reserveType: string
  year: string
  reserveDate: string
  ticketNo: string
  reserveId: number
  title: string
  reserveBeginTime: number
  mode: string
  timeSyncStrategy: string
  timeOffsetMillis: number
  timeSyncedAt: string
  pollIntervalMillis: number
  status: string
  lastMessage: string
  lastCheckedAt: string
  createdAt: string
  updatedAt: string
}

export interface BWSTaskInput {
  name: string
  accountId: number
  proxyGroupId: number
  proxyMode: string
  reserveType: string
  year: string
  reserveDate: string
  ticketNo: string
  reserveId: number
  title: string
  reserveBeginTime: number
  mode: string
  timeSyncStrategy: string
  pollIntervalMillis: number
}

export interface BWSTaskLog {
  id: number
  taskId: number
  level: string
  message: string
  createdAt: string
  taskName: string
  accountName: string
  userName: string
}

export const API_BASE = import.meta.env.VITE_API_BASE ?? ''

const USER_AUTH_TOKEN_KEY = 'biligo.userAuth.token'
const USER_AUTH_EXPIRES_KEY = 'biligo.userAuth.expiresAt'

type APIRequestInit = RequestInit & {
  skipUnauthorizedHandler?: boolean
}

let userAuthToken = localStorage.getItem(USER_AUTH_TOKEN_KEY) ?? ''
let unauthorizedHandler: (() => void) | undefined

export function getUserAuthToken() {
  return userAuthToken
}

export function setUserAuthToken(token: string, expiresAt: string) {
  userAuthToken = token
  localStorage.setItem(USER_AUTH_TOKEN_KEY, token)
  localStorage.setItem(USER_AUTH_EXPIRES_KEY, expiresAt)
}

export function clearUserAuthToken() {
  userAuthToken = ''
  localStorage.removeItem(USER_AUTH_TOKEN_KEY)
  localStorage.removeItem(USER_AUTH_EXPIRES_KEY)
}

export function getUserAuthExpiresAt() {
  return localStorage.getItem(USER_AUTH_EXPIRES_KEY) ?? ''
}

export function setUnauthorizedHandler(handler: () => void) {
  unauthorizedHandler = handler
}

async function request<T>(path: string, options: APIRequestInit = {}): Promise<T> {
  const { skipUnauthorizedHandler, headers, ...fetchOptions } = options
  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string> | undefined),
  }
  if (userAuthToken) {
    requestHeaders.Authorization = `Bearer ${userAuthToken}`
  }

  const response = await fetch(`${API_BASE}${path}`, {
    headers: requestHeaders,
    ...fetchOptions,
  })

  if (!response.ok) {
    let message = `${response.status} ${response.statusText}`
    try {
      const data = await response.json()
      if (data?.error) {
        message = data.error
      }
    } catch {
      // Keep the HTTP status message.
    }
    if (response.status === 401 && !skipUnauthorizedHandler) {
      unauthorizedHandler?.()
    }
    throw new Error(message)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json() as Promise<T>
}

export const api = {
  health: () => request<Health>('/api/health'),
  announcement: () => request<Announcement>('/api/announcement', { skipUnauthorizedHandler: true }),
  notificationTip: () => request<NotificationTip>('/api/notification-tip', { skipUnauthorizedHandler: true }),
  startUserQRLogin: () =>
    request<QRLoginStartResponse>('/api/user-auth/qr/start', { method: 'POST', skipUnauthorizedHandler: true }),
  pollUserQRLogin: (payload: QRLoginPollInput) =>
    request<QRLoginPollResponse>('/api/user-auth/qr/poll', {
      method: 'POST',
      body: JSON.stringify(payload),
      skipUnauthorizedHandler: true,
    }),
  userSession: () => request<UserAuthResponse>('/api/user-auth/session', { skipUnauthorizedHandler: true }),
  userLogout: () => request<void>('/api/user-auth/logout', { method: 'POST', skipUnauthorizedHandler: true }),
  session: () => request<SessionSummary>('/api/auth/session'),

  listAccounts: () => request<Account[]>('/api/accounts'),
  createAccount: (payload: AccountInput) =>
    request<Account>('/api/accounts', { method: 'POST', body: JSON.stringify(payload) }),
  updateAccount: (id: number, payload: AccountInput) =>
    request<Account>(`/api/accounts/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  exportAccounts: (payload: AccountBatchExportInput) =>
    request<AccountBatchExportResponse>('/api/accounts/export', { method: 'POST', body: JSON.stringify(payload) }),
  importAccounts: (payload: AccountImportInput) =>
    request<AccountImportResponse>('/api/accounts/import', { method: 'POST', body: JSON.stringify(payload) }),
  getAccountCookie: (id: number) => request<AccountCookieResponse>(`/api/accounts/${id}/cookie`),
  verifyAccount: (id: number) =>
    request<AccountVerifyResponse>(`/api/accounts/${id}/verify`, { method: 'POST' }),
  deleteAccount: (id: number) => request<void>(`/api/accounts/${id}`, { method: 'DELETE' }),

  listTicketProjectHistory: () => request<TicketProjectHistory[]>('/api/ticket-projects/history'),
  fetchTicketProject: (payload: TicketProjectFetchInput) =>
    request<TicketProject>('/api/ticket-projects/fetch', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  fetchTicketAccountContext: (payload: TicketAccountContextInput) =>
    request<TicketAccountContext>('/api/ticket-projects/account-context', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  listTasks: () => request<Task[]>('/api/tasks'),
  createTask: (payload: TaskInput) =>
    request<Task>('/api/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  updateTask: (id: number, payload: TaskInput) =>
    request<Task>(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteTask: (id: number) => request<void>(`/api/tasks/${id}`, { method: 'DELETE' }),
  dispatchTask: (id: number) => request<Task>(`/api/tasks/${id}/dispatch`, { method: 'POST' }),
  pauseTask: (id: number) => request<Task>(`/api/tasks/${id}/pause`, { method: 'POST' }),
  fetchBWSInfo: (payload: BWSInfoInput) =>
    request<BWSReservationInfo>('/api/bws/info', { method: 'POST', body: JSON.stringify(payload) }),
  fetchBWSMyReservations: (accountId: number, year: string) =>
    request<BWSMyReservationList>(`/api/bws/my-reservations?accountId=${accountId}&year=${encodeURIComponent(year)}`),
  listBWSTasks: () => request<BWSTask[]>('/api/bws/tasks'),
  createBWSTask: (payload: BWSTaskInput) =>
    request<BWSTask>('/api/bws/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  updateBWSTask: (id: number, payload: BWSTaskInput) =>
    request<BWSTask>(`/api/bws/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteBWSTask: (id: number) => request<void>(`/api/bws/tasks/${id}`, { method: 'DELETE' }),
  dispatchBWSTask: (id: number) => request<BWSTask>(`/api/bws/tasks/${id}/dispatch`, { method: 'POST' }),
  pauseBWSTask: (id: number) => request<BWSTask>(`/api/bws/tasks/${id}/pause`, { method: 'POST' }),
  listBWSTaskLogs: (taskId: number) => request<BWSTaskLog[]>(`/api/bws/tasks/${taskId}/logs`),
  listBWSLogs: (taskId?: number) =>
    request<BWSTaskLog[]>(taskId ? `/api/bws/logs?task_id=${taskId}` : '/api/bws/logs'),
  listNotifications: () => request<Notification[]>('/api/notifications'),
  createNotification: (payload: NotificationInput) =>
    request<Notification>('/api/notifications', { method: 'POST', body: JSON.stringify(payload) }),
  updateNotification: (id: number, payload: NotificationInput) =>
    request<Notification>(`/api/notifications/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteNotification: (id: number) => request<void>(`/api/notifications/${id}`, { method: 'DELETE' }),
  testNotification: (id: number) => request<Notification>(`/api/notifications/${id}/test`, { method: 'POST' }),
  enableNotification: (id: number) => request<Notification>(`/api/notifications/${id}/enable`, { method: 'POST' }),
  disableNotification: (id: number) => request<Notification>(`/api/notifications/${id}/disable`, { method: 'POST' }),
  listProxyGroups: () => request<ProxyGroup[]>('/api/proxy-groups'),
  createProxyGroup: (payload: ProxyGroupInput) =>
    request<ProxyGroup>('/api/proxy-groups', { method: 'POST', body: JSON.stringify(payload) }),
  updateProxyGroup: (id: number, payload: ProxyGroupInput) =>
    request<ProxyGroup>(`/api/proxy-groups/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProxyGroup: (id: number) => request<void>(`/api/proxy-groups/${id}`, { method: 'DELETE' }),
  listProxyNodes: (groupId: number) => request<ProxyNode[]>(`/api/proxy-groups/${groupId}/nodes`),
  createProxyNode: (groupId: number, payload: ProxyNodeInput) =>
    request<ProxyNode>(`/api/proxy-groups/${groupId}/nodes`, { method: 'POST', body: JSON.stringify(payload) }),
  updateProxyNode: (id: number, payload: ProxyNodeInput) =>
    request<ProxyNode>(`/api/proxy-nodes/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProxyNode: (id: number) => request<void>(`/api/proxy-nodes/${id}`, { method: 'DELETE' }),
  testProxyGroup: (groupId: number) => request<ProxyGroup>(`/api/proxy-groups/${groupId}/test`, { method: 'POST' }),
  pullProxyGroup: (groupId: number) =>
    request<ProxyGroup>(`/api/proxy-groups/${groupId}/pull`, { method: 'POST' }),
  listLogs: (taskId?: number) =>
    request<TaskLog[]>(taskId ? `/api/logs?task_id=${taskId}` : '/api/logs'),
}
