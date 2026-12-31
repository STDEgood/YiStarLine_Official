'use strict';

/* =========================================================
   vivo 孩子守护 · 家长端
   单页应用数据与界面逻辑
   ========================================================= */

const STORAGE_KEY = 'vivo-child-guard-state-v1';
const ASSET_PATH = 'assets/vivo/';
const DAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const DAY_CHARS = ['日', '一', '二', '三', '四', '五', '六'];

const PHASES = [
    { id: 'morning', label: '上午', range: '06:00–12:00' },
    { id: 'afternoon', label: '下午', range: '12:00–18:00' },
    { id: 'evening', label: '晚上', range: '18:00–24:00' },
    { id: 'night', label: '夜间', range: '00:00–06:00' }
];
const PHASE_MAP = Object.fromEntries(PHASES.map(phase => [phase.id, phase]));

const TRACKED_APPS = [
    'bilibili', 'baicizhan', 'baidupan', 'wechat', 'qq', 'douyin',
    'wangzhe', 'weibo', 'cloud123', 'baiduime', 'system'
];

const APP_LOGOS = {
    bilibili: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.4 4.6 5.8 2.5M16.6 4.6l1.6-2.1"/><rect x="3.4" y="5.5" width="17.2" height="13.2" rx="4.2"/><path d="M10.1 10.1l4.4 2.6-4.4 2.6z" fill="currentColor" stroke="none"/></svg>',
    baicizhan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.1c-2.1-1.2-4.6-1.4-7.3-.8v11.2c2.7-.6 5.2-.4 7.3.8 2.1-1.2 4.6-1.4 7.3-.8V5.3c-2.7-.6-5.2-.4-7.3.8z"/><path d="M12 6.1v11.2"/></svg>',
    baidupan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.6 18h9.5a3.8 3.8 0 0 0 .8-7.5 5.7 5.7 0 0 0-10.9-1.2A4.4 4.4 0 0 0 7.6 18z"/><path d="M8.6 14.5h7"/></svg>',
    wechat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.6 4.2c-3.8 0-6.8 2.4-6.8 5.5 0 1.8.9 3.4 2.4 4.4l-.6 2.4 2.7-1.4c.7.2 1.5.3 2.3.3.2 0 .5 0 .7-.1a4.8 4.8 0 0 1-.2-1.4c0-3.1 2.9-5.5 6.5-5.5.3 0 .5 0 .8.1-.6-2.6-3.6-4.3-7.8-4.3z"/><circle cx="7.1" cy="8.8" r=".8" fill="#28B460"/><circle cx="12.1" cy="8.8" r=".8" fill="#28B460"/><path d="M15.7 11.2c-3.2 0-5.8 2.1-5.8 4.6s2.6 4.6 5.8 4.6c.7 0 1.4-.1 2-.3l2.2 1.1-.5-2c1.3-.9 2.1-2.2 2.1-3.7 0-2.4-2.6-4.3-5.8-4.3z"/><circle cx="14" cy="15" r=".65" fill="#28B460"/><circle cx="18" cy="15" r=".65" fill="#28B460"/></svg>',
    qq: '<span class="logo-text">QQ</span>',
    douyin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.8 3.5c.4 2.1 1.8 3.6 4.2 3.8v3c-1.6 0-3-.5-4.2-1.4v6.3c0 3.8-2.8 6.3-6.2 6.3-3.1 0-5.7-2.3-5.7-5.6 0-3.3 2.7-5.7 6.1-5.5.3 0 .6 0 .9.1v3.1c-.3-.1-.6-.2-.9-.2-1.8 0-3.1 1.1-3.1 2.7 0 1.5 1.2 2.5 2.7 2.5 1.8 0 3.1-1.2 3.1-3.3V3.5h3.1z"/></svg>',
    wangzhe: '<span class="logo-text">王</span>',
    weibo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 15.6c.4 3 3.6 4.3 7 3.6 3.4-.7 6-3.2 5.4-5.8-.5-2.2-3.6-2.6-6.6-1.8-3.3.8-6 2.1-5.8 4z"/><ellipse cx="10.2" cy="15.4" rx="2.2" ry="1.6"/><path d="M14.3 5.2c2.5-.4 4.8 1.1 5.5 3.6M14.1 8.2c1.4-.1 2.6.7 3 2"/></svg>',
    cloud123: '<span class="logo-text">123</span>',
    baiduime: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.7" y="6.5" width="18.6" height="11" rx="3.2"/><path d="M6 10h1M9 10h1M12 10h1M15 10h1M18 10h.1M6 14h1M9 14h1M12 14h6"/></svg>',
    system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 2.7v3M12 18.3v3M2.7 12h3M18.3 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1"/></svg>'
};

const APP_ICON_STYLES = {
    bilibili: 'linear-gradient(135deg,#FF90B4,#FB5D92)',
    baicizhan: 'linear-gradient(135deg,#5D8BFF,#3F68EC)',
    baidupan: 'linear-gradient(135deg,#62B7FF,#2E85F7)',
    wechat: 'linear-gradient(135deg,#3AD17B,#22B15F)',
    qq: 'linear-gradient(135deg,#4DC7FF,#1AA3EF)',
    douyin: 'linear-gradient(135deg,#2A303A,#11151B)',
    wangzhe: 'linear-gradient(135deg,#F5C55A,#E59A27)',
    weibo: 'linear-gradient(135deg,#FFA85C,#F26945)',
    cloud123: 'linear-gradient(135deg,#63C8FF,#378CF2)',
    baiduime: 'linear-gradient(135deg,#5C8DFF,#3566E8)',
    system: 'linear-gradient(135deg,#BCC7D8,#8A98AD)'
};

const APP_CATALOG = {
    bilibili: { name: '哔哩哔哩', category: '影音' },
    baicizhan: { name: '百词斩', category: '学习' },
    baidupan: { name: '百度网盘', category: '工具' },
    wechat: { name: '微信', category: '社交' },
    qq: { name: 'QQ', category: '社交' },
    douyin: { name: '抖音', category: '影音' },
    wangzhe: { name: '王者荣耀', category: '游戏' },
    weibo: { name: '微博', category: '社交' },
    cloud123: { name: '123云盘', category: '工具' },
    baiduime: { name: '百度输入法定制版', category: '工具' },
    system: { name: '系统服务', category: '系统' }
};

const ICONS = {
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8"/><path d="M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8"/><path d="M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16"/><path d="M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M4 12h16"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.6 2.4L16 9.2"/>',
    device: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.4 18.3h3.2"/>',
    apps: '<rect x="4" y="4" width="6.2" height="6.2" rx="1.7"/><rect x="13.8" y="4" width="6.2" height="6.2" rx="1.7"/><rect x="4" y="13.8" width="6.2" height="6.2" rx="1.7"/><rect x="13.8" y="13.8" width="6.2" height="6.2" rx="1.7"/>',
    checkSquare: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12.3l2.6 2.5 5.4-5.5"/>',
    heart: '<path d="M12 20.4C9.6 18.3 4 14.2 4 9.7A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 8 2.5c0 4.5-5.6 8.6-8 10.7z"/>',
    folder: '<path d="M3.5 7.2A2.2 2.2 0 0 1 5.7 5h4l1.8 2.2h6.8a2.2 2.2 0 0 1 2.2 2.2v6.8a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2V7.2z"/>',
    shield: '<path d="M12 3.2l7 2.6v5.5c0 4.3-2.8 7.7-7 9.2-4.2-1.5-7-4.9-7-9.2V5.8l7-2.6z"/><path d="M8.8 12.1l2.1 2.1 4.3-4.4"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3.2 2.5-5.1 5.5-5.1s5 1.9 5.5 5.1"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c2.4.2 4 1.8 4.5 4.3"/>',
    bell: '<path d="M6.5 17h11l-1.1-1.8v-4.5a4.4 4.4 0 0 0-8.8 0v4.5L6.5 17z"/><path d="M10 19.2a2.1 2.1 0 0 0 4 0"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9.3a2.4 2.4 0 1 1 3.7 2c-.9.6-1.4 1.2-1.4 2.2"/><circle cx="12" cy="16.9" r=".8" fill="currentColor" stroke="none"/>',
    feedback: '<path d="M4 5.5h16v11.2H8l-4 3.2V5.5z"/><path d="M8 9h8M8 12.2h5.2"/>',
    refresh: '<path d="M19 8.5V5h-3.5"/><path d="M5 15.5V19h3.5"/><path d="M18.2 5.3a8 8 0 0 0-12.9 2.8"/><path d="M5.8 18.7a8 8 0 0 0 12.9-2.8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.5v6"/><circle cx="12" cy="7.5" r=".9" fill="currentColor" stroke="none"/>',
    settings: '<path d="M4 7h9.5M17 7h3M4 12h3M10.5 12h9.5M4 17h7M14.5 17h5.5"/><circle cx="15.7" cy="7" r="2"/><circle cx="8.7" cy="12" r="2"/><circle cx="12.7" cy="17" r="2"/>',
    time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 1.9"/>',
    sun: '<circle cx="12" cy="12" r="3.7"/><path d="M12 2.8v2.5M12 18.7v2.5M2.8 12h2.5M18.7 12h2.5M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8"/>',
    moon: '<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8.2 8.2 0 1 0 9.7 9.7z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20 20"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    warning: '<path d="M12 3.8 21 19H3L12 3.8z"/><path d="M12 9.3v4.5"/><circle cx="12" cy="16.6" r=".8" fill="currentColor" stroke="none"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20l4.2-1 10.4-10.4-3.2-3.2L5 15.8 4 20z"/><path d="M13.5 7.2l3.2 3.2"/>',
    trash: '<path d="M4 7h16M9 7V4.8h6V7M6.5 7l.9 12.2h9.2L17.5 7"/><path d="M10 10.5v5.2M14 10.5v5.2"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="8.5" cy="10" r="1.5"/><path d="M4.5 17l4.4-4.2 3 2.6 2.4-2.2 5.2 4.8"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2.4"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><circle cx="12" cy="15.3" r="1.2"/>',
    phone: '<path d="M7.2 3.8l3 2.5-.9 2.4a12 12 0 0 0 6 6l2.4-.9 2.5 3-1.5 2.1c-1 1.3-2.7 1.6-4.1.9A20 20 0 0 1 4.2 8.4c-.6-1.3-.2-3 1-3.9l2-.7z"/>',
    headset: '<path d="M4.5 13v-1.2a7.5 7.5 0 0 1 15 0V13"/><rect x="3" y="12.5" width="4" height="6" rx="2"/><rect x="17" y="12.5" width="4" height="6" rx="2"/><path d="M19 18.5v.6a2.4 2.4 0 0 1-2.4 2.4H13"/>',
    send: '<path d="M21 3 10 14"/><path d="M21 3l-6.6 18-4.4-7-7-4.4L21 3z"/>',
    chevronDown: '<path d="M6 9.5l6 6 6-6"/>',
    chevron: '<path d="M9 5.5l6.5 6.5L9 18.5"/>',
    check: '<path d="M5 12.4l4.4 4.4L19 6.8"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M4.9 20c.6-3.8 3.4-6.1 7.1-6.1s6.5 2.3 7.1 6.1"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.6v5.2"/><circle cx="12" cy="16.2" r=".9" fill="currentColor" stroke="none"/>',
    qr: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M14 14h2.5v2.5H14zM18.5 18.5H21M14 18.5h2M19.5 14h1M19.5 17v1.5"/>',
    chevronLeft: '<path d="M14.5 5l-7 7 7 7"/>'
};

const PAGE_META = {
    'page-home': { header: 'home', title: '首页' },
    'page-guard': { header: 'root', heading: '守护设置', title: '守护设置' },
    'page-notify': { header: 'root', heading: '通知', title: '通知', action: 'notifyRead' },
    'page-profile': { header: 'root', heading: '我的', title: '我的' },
    'page-child': { header: 'sub', title: '您守护的孩子' },
    'page-guard-active': { header: 'sub', title: '正在守护' },
    'page-device-limit': { header: 'sub', title: '设备限额' },
    'page-stop-edit': { header: 'none', title: '编辑停用时间' },
    'page-limit-edit': { header: 'none', title: '编辑可用时长' },
    'page-app-limit': { header: 'sub', title: '应用限额' },
    'page-always-allow': { header: 'sub', title: '始终允许' },
    'page-health-guard': { header: 'sub', title: '健康守护' },
    'page-install-permission': { header: 'sub', title: '应用安装许可' },
    'page-profile-edit': { header: 'sub', title: '编辑资料' },
    'page-settings': { header: 'sub', title: '设置' },
    'page-advanced': { header: 'sub', title: '高级选项' },
    'page-manual-usage': { header: 'sub', title: '手动调整使用时间' },
    'page-family': { header: 'sub', title: '家庭群组' },
    'page-member-parent': { header: 'sub', title: '成员信息' },
    'page-member-child': { header: 'sub', title: '成员信息' },
    'page-security': { header: 'sub', title: '账号与安全' },
    'page-appeal': { header: 'sub', title: '账号申诉' },
    'page-freeze': { header: 'sub', title: '开始冻结' },
    'page-cancel-account': { header: 'sub', title: '账号注销' },
    'page-help': { header: 'sub', title: '孩子守护' },
    'page-about': { header: 'sub', title: '关于' },
    'page-feedback': { header: 'sub', title: '问题反馈' },
    'page-support': { header: 'sub', title: 'vivo在线客服' }
};

const ROOT_PAGES = ['page-home', 'page-guard', 'page-notify', 'page-profile'];
const TAB_PAGES = {
    home: 'page-home',
    guard: 'page-guard',
    notify: 'page-notify',
    profile: 'page-profile'
};

let state = null;
let currentPageId = 'page-home';
let currentTabId = 'home';
let historyStack = [];
let overlayIsOpen = false;
let editDraft = null;
let manualDraft = null;
let manualAppId = 'bilibili';
let manualPhaseId = 'morning';
let notifyFilter = 'all';
let supportMessages = [];
let toastTimer = null;
let autoTimer = null;
let clockTimer = null;
let themeTimer = null;

/* =========================================================
   基础工具
   ========================================================= */

function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function clone(value) {
    return JSON.parse(JSON.stringify(value));
}

function clampInteger(value, min, max, fallback = 0) {
    const parsed = Number.parseInt(value, 10);
    if (Number.isNaN(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
}

function pad2(number) {
    return String(number).padStart(2, '0');
}

function todayKey(date = new Date()) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function nowStamp(date = new Date()) {
    return `${todayKey(date)} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

function timeText(date = new Date()) {
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function timeToMinutes(text) {
    const parts = String(text || '0:0').split(':');
    return Number(parts[0] || 0) * 60 + Number(parts[1] || 0);
}

function minutesToTime(total) {
    const safe = ((Number(total) % 1440) + 1440) % 1440;
    return `${pad2(Math.floor(safe / 60))}:${pad2(safe % 60)}`;
}

function formatDuration(minutes) {
    const value = Math.max(0, Math.round(Number(minutes) || 0));
    const hours = Math.floor(value / 60);
    const remaining = value % 60;
    if (hours > 0 && remaining > 0) return `${hours}小时${remaining}分钟`;
    if (hours > 0) return `${hours}小时`;
    return `${remaining}分钟`;
}

function formatDurationParts(minutes) {
    const value = Math.max(0, Math.round(Number(minutes) || 0));
    return { hours: Math.floor(value / 60), minutes: value % 60 };
}

function formatRepeat(days) {
    const selected = DAY_CHARS.filter((_, index) => Boolean(days && days[index]));
    if (selected.length === 7) return '每天';
    if (selected.length === 0) return '未选择';
    if (selected.length === 5 && days[1] && days[2] && days[3] && days[4] && days[5]) return '工作日';
    if (selected.length === 2 && days[0] && days[6]) return '周末';
    return selected.map(character => `周${character}`).join('、');
}

function formatStopRange(stop) {
    const start = timeToMinutes(stop.start);
    const end = timeToMinutes(stop.end);
    return `${stop.start}-${start > end ? '次日' : ''}${stop.end}`;
}

function allowedWindowText(stop) {
    if (!stop.enabled) return '全天';
    const start = stop.end;
    const end = stop.start;
    return `${start}-${timeToMinutes(start) > timeToMinutes(end) ? '次日' : ''}${end}`;
}

function allowedWindowDescription(stop) {
    if (!stop.enabled) return '停用时间已关闭，自动更新可在全天进行';
    const repeat = formatRepeat(stop.days);
    return `${repeat} ${allowedWindowText(stop)} 可用`;
}

function isStopActiveAt(date, stop) {
    if (!stop.enabled) return false;
    const start = timeToMinutes(stop.start);
    const end = timeToMinutes(stop.end);
    const minutes = date.getHours() * 60 + date.getMinutes();
    const today = date.getDay();
    const yesterday = (today + 6) % 7;
    if (start === end) return false;
    if (start < end) {
        return Boolean(stop.days[today]) && minutes >= start && minutes < end;
    }
    if (minutes >= start) return Boolean(stop.days[today]);
    if (minutes < end) return Boolean(stop.days[yesterday]);
    return false;
}

function getDailyLimitForDate(date = new Date()) {
    if (!state.settings.limitEnabled) return null;
    if (!state.settings.limitDays[date.getDay()]) return null;
    return Math.max(0, Number(state.settings.dailyLimit) || 0);
}

function getDailyLimitText(date = new Date()) {
    const limit = getDailyLimitForDate(date);
    return limit == null ? '未设置每日上限' : `每日可用 ${formatDuration(limit)}`;
}

function getCurrentPhaseId(date = new Date()) {
    const hour = date.getHours();
    if (hour < 6) return 'night';
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
}

function getAutoStatus(date = new Date()) {
    if (!state.settings.autoUpdate) {
        return {
            canUpdate: false,
            tone: 'warn',
            title: '自动更新已关闭',
            desc: '开启后会在可用时段内随机增加使用时长。'
        };
    }
    if (state.usage.manualOverride) {
        return {
            canUpdate: false,
            tone: 'warn',
            title: '手动调整优先',
            desc: '当前使用时间来自手动校准，自动更新不会覆盖。'
        };
    }
    if (state.settings.guardPaused) {
        return {
            canUpdate: false,
            tone: 'warn',
            title: '守护已暂停',
            desc: '恢复守护后，自动更新使用时间才会继续。'
        };
    }
    if (isStopActiveAt(date, state.settings.stop)) {
        return {
            canUpdate: false,
            tone: 'warn',
            title: '当前处于停用时段',
            desc: `${allowedWindowDescription(state.settings.stop)}，自动更新暂时暂停。`
        };
    }
    const limit = getDailyLimitForDate(date);
    const total = totalUsage();
    if (limit != null && total >= limit) {
        return {
            canUpdate: false,
            tone: 'warn',
            title: '已达到今日可用时长',
            desc: '可用时长用完后自动更新会暂停，可等待次日或手动调整。'
        };
    }
    return {
        canUpdate: true,
        tone: 'green',
        title: '自动更新中',
        desc: `${allowedWindowDescription(state.settings.stop)}，每次随机增加 1–3 分钟${limit != null ? `，最高不超过 ${formatDuration(limit)}` : ''}。`
    };
}

/* =========================================================
   状态
   ========================================================= */

function emptyUsageApps() {
    const apps = {};
    TRACKED_APPS.forEach(appId => {
        apps[appId] = {};
        PHASES.forEach(phase => { apps[appId][phase.id] = 0; });
    });
    return apps;
}

function initialUsageApps() {
    const apps = emptyUsageApps();
    apps.bilibili = { morning: 4, afternoon: 7, evening: 7, night: 0 };
    apps.baicizhan = { morning: 4, afternoon: 4, evening: 3, night: 0 };
    apps.baidupan = { morning: 0, afternoon: 2, evening: 2, night: 0 };
    apps.system = { morning: 3, afternoon: 5, evening: 7, night: 0 };
    return apps;
}

function createDailyUsage() {
    return {
        date: todayKey(),
        apps: initialUsageApps(),
        manualOverride: false,
        manualUpdatedAt: null,
        lastAutoUpdate: null,
        manualRecords: []
    };
}

function createDefaultState() {
    return {
        version: 1,
        settings: {
            themeMode: 'light',
            autoUpdate: true,
            stop: {
                enabled: true,
                start: '23:00',
                end: '07:00',
                days: [true, true, true, true, true, true, true]
            },
            dailyLimit: 60,
            limitEnabled: true,
            limitDays: [true, true, true, true, true, true, true],
            continuousUse: 45,
            restTime: 10,
            health: {
                eye: false,
                light: true,
                walking: true,
                shaking: true,
                lying: true,
                rest: true
            },
            install: { install: true, uninstall: true },
            alwaysAllow: ['cloud123', 'baicizhan', 'baiduime'],
            appLimits: [],
            guardPaused: false
        },
        usage: createDailyUsage(),
        profile: { name: '小蜗牛', avatar: `${ASSET_PATH}avatar-parent.svg` },
        child: {
            name: '宝宝1',
            account: 'kid04990567',
            birthdate: '2016-10-07',
            gender: '女',
            role: '孩子',
            note: '',
            device: 'vivo X80',
            syncTime: '2026-10-07 13:58:48',
            avatar: `${ASSET_PATH}avatar-child.svg`
        },
        notifications: [
            { id: 'notice-guard', time: '12:49', text: '您已远程守护 宝宝1 (kid04990567)', unread: true },
            { id: 'notice-install', time: '13:20', text: '宝宝1 申请安装“游戏中心”，请及时处理。', unread: false }
        ],
        family: { parentRole: '家庭群主' }
    };
}

function normalizeUsageApps(rawApps) {
    const normalized = emptyUsageApps();
    if (!rawApps || typeof rawApps !== 'object') return normalized;
    TRACKED_APPS.forEach(appId => {
        const record = rawApps[appId];
        if (!record || typeof record !== 'object') return;
        PHASES.forEach(phase => {
            normalized[appId][phase.id] = clampInteger(record[phase.id], 0, 1440, 0);
        });
    });
    return normalized;
}

function normalizeDays(value, fallback = true) {
    if (!Array.isArray(value) || value.length !== 7) return [fallback, fallback, fallback, fallback, fallback, fallback, fallback];
    return value.map(Boolean);
}

function loadState() {
    let parsed = null;
    try {
        parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch (error) {
        parsed = null;
    }
    if (!parsed || typeof parsed !== 'object') return createDefaultState();

    const defaults = createDefaultState();
    const loaded = { ...defaults, ...parsed };

    loaded.settings = { ...defaults.settings, ...(parsed.settings || {}) };
    loaded.settings.stop = { ...defaults.settings.stop, ...((parsed.settings || {}).stop || {}) };
    loaded.settings.stop.days = normalizeDays(loaded.settings.stop.days, true);
    loaded.settings.health = { ...defaults.settings.health, ...((parsed.settings || {}).health || {}) };
    loaded.settings.install = { ...defaults.settings.install, ...((parsed.settings || {}).install || {}) };
    loaded.settings.limitDays = normalizeDays(loaded.settings.limitDays, true);
    loaded.settings.alwaysAllow = Array.isArray(loaded.settings.alwaysAllow)
        ? loaded.settings.alwaysAllow.filter(appId => APP_CATALOG[appId])
        : defaults.settings.alwaysAllow;
    loaded.settings.appLimits = Array.isArray(loaded.settings.appLimits)
        ? loaded.settings.appLimits.filter(item => item && APP_CATALOG[item.appId]).map(item => ({
            appId: item.appId,
            minutes: clampInteger(item.minutes, 0, 1440, 30)
        }))
        : [];
    loaded.settings.themeMode = ['light', 'dark', 'time'].includes(loaded.settings.themeMode)
        ? loaded.settings.themeMode : 'light';

    loaded.usage = { ...defaults.usage, ...(parsed.usage || {}) };
    loaded.usage.apps = normalizeUsageApps((parsed.usage || {}).apps);
    loaded.usage.manualRecords = Array.isArray(loaded.usage.manualRecords)
        ? loaded.usage.manualRecords.filter(record => record && record.text).slice(0, 12)
        : [];
    if (loaded.usage.date !== todayKey()) loaded.usage = createDailyUsage();

    loaded.profile = { ...defaults.profile, ...(parsed.profile || {}) };
    loaded.child = { ...defaults.child, ...(parsed.child || {}) };
    loaded.child.name = String(loaded.child.name || defaults.child.name);
    loaded.child.note = String(loaded.child.note || '');
    loaded.child.account = String(loaded.child.account || defaults.child.account);
    loaded.child.birthdate = String(loaded.child.birthdate || defaults.child.birthdate);
    loaded.child.gender = String(loaded.child.gender || defaults.child.gender);
    loaded.child.role = String(loaded.child.role || defaults.child.role);
    loaded.child.syncTime = String(loaded.child.syncTime || defaults.child.syncTime);
    loaded.profile.name = String(loaded.profile.name || defaults.profile.name);
    loaded.family = { ...defaults.family, ...(parsed.family || {}) };

    loaded.notifications = Array.isArray(parsed.notifications) && parsed.notifications.length
        ? parsed.notifications.filter(item => item && item.id && item.text).map(item => ({
            id: String(item.id),
            time: String(item.time || ''),
            text: String(item.text),
            unread: Boolean(item.unread)
        }))
        : defaults.notifications;

    return loaded;
}

function persistState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        /* 无法写入本地存储时，当前会话仍然可以继续使用 */
    }
}

function ensureCurrentDay() {
    const key = todayKey();
    if (state.usage.date === key) return false;
    state.usage = createDailyUsage();
    if (currentPageId === 'page-manual-usage') {
        manualDraft = clone(state.usage.apps);
        manualAppId = 'bilibili';
        manualPhaseId = 'morning';
    }
    persistState();
    return true;
}

/* =========================================================
   小图标与通用 HTML
   ========================================================= */

function ico(name, extraClass = '') {
    return `<svg class="ico ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
}

function appIcon(appId, extraClass = '') {
    const logo = APP_LOGOS[appId] || APP_LOGOS.system;
    const style = APP_ICON_STYLES[appId] || APP_ICON_STYLES.system;
    return `<span class="app-icon ${extraClass}" style="background:${style}" aria-hidden="true">${logo}</span>`;
}

function appName(appId) {
    return APP_CATALOG[appId] ? APP_CATALOG[appId].name : appId;
}

function appTotal(appId, apps = state.usage.apps) {
    if (!apps || !apps[appId]) return 0;
    return PHASES.reduce((sum, phase) => sum + (Number(apps[appId][phase.id]) || 0), 0);
}

function totalUsage(apps = state.usage.apps) {
    return TRACKED_APPS.reduce((sum, appId) => sum + appTotal(appId, apps), 0);
}

function topApps(count = 3) {
    return TRACKED_APPS
        .filter(appId => appId !== 'system')
        .map(appId => ({ id: appId, total: appTotal(appId) }))
        .filter(item => item.total > 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, count);
}

function chevron() {
    return `<span class="chev" aria-hidden="true">${ico('chevron')}</span>`;
}

function makeSwitch(on, action, label, extraClass = '') {
    return `<button type="button" class="switch ${on ? 'on' : ''} ${extraClass}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${esc(label)}" onclick="${action}"><span></span></button>`;
}

function makeRowButton(options) {
    const {
        icon = '',
        iconClass = '',
        title = '',
        titleHtml = '',
        subtitle = '',
        subtitleClass = '',
        sideHtml = '',
        onClick = '',
        chevron: showChevron = true,
        rowClass = ''
    } = options;
    return `<button type="button" class="list-row ${rowClass}" ${onClick ? `onclick="${onClick}"` : ''}>
        ${icon ? `<span class="row-icon ${iconClass}">${ico(icon)}</span>` : ''}
        <span class="row-main">
            <span class="row-title">${titleHtml || esc(title)}</span>
            ${subtitle ? `<span class="row-sub ${subtitleClass}">${esc(subtitle)}</span>` : ''}
        </span>
        ${sideHtml ? `<span class="row-side">${sideHtml}</span>` : ''}
        ${showChevron ? chevron() : ''}
    </button>`;
}

function emptyStateHtml(title, description) {
    return `<div class="empty-state compact">
        <img src="${ASSET_PATH}empty-study.svg" alt="卡通孩子学习的插画">
        <p class="empty-title">${esc(title)}</p>
        <p class="empty-desc">${esc(description)}</p>
    </div>`;
}

function noticeRow(title, description) {
    return `<div class="note-card">${ico('info')}<span><strong>${esc(title)}</strong><br>${esc(description)}</span></div>`;
}

/* =========================================================
   弹层与选择器
   ========================================================= */

function overlayElement() {
    return document.getElementById('overlay');
}

function openOverlay(markup, center = false) {
    const overlay = overlayElement();
    overlay.innerHTML = markup;
    overlay.classList.toggle('center', Boolean(center));
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    overlayIsOpen = true;
}

function closeOverlay() {
    const overlay = overlayElement();
    overlay.classList.remove('open', 'center');
    overlay.innerHTML = '';
    overlay.setAttribute('aria-hidden', 'true');
    overlayIsOpen = false;
}

function sheetHeader(title, subtitle = '', closeLabel = '关闭') {
    return `<div class="overlay-header">
        <div>
            <h2 class="overlay-title">${esc(title)}</h2>
            ${subtitle ? `<p class="overlay-subtitle">${esc(subtitle)}</p>` : ''}
        </div>
        <button type="button" class="overlay-close" aria-label="${esc(closeLabel)}" onclick="closeOverlay()">${ico('close')}</button>
    </div>`;
}

function openSheet(options) {
    const {
        title = '',
        subtitle = '',
        options: sheetOptions = [],
        cancelText = '取消',
        selectedIndex = -1,
        onSelect = null
    } = options;
    openOverlay(`<div class="overlay-sheet">
        ${sheetHeader(title, subtitle)}
        <div class="overlay-simple-actions">
            ${sheetOptions.map((option, index) => `<button type="button" class="sheet-option ${option.danger ? 'danger' : ''} ${option.primary ? 'primary' : ''}" data-sheet-index="${index}">${esc(option.label)}</button>`).join('')}
            ${cancelText ? `<button type="button" class="sheet-option sheet-cancel" onclick="closeOverlay()">${esc(cancelText)}</button>` : ''}
        </div>
    </div>`);
    document.querySelectorAll('[data-sheet-index]').forEach(button => {
        button.addEventListener('click', () => {
            const index = Number(button.dataset.sheetIndex);
            closeOverlay();
            if (typeof onSelect === 'function') onSelect(index, sheetOptions[index]);
        });
    });
}

function openConfirmDialog(options) {
    const {
        title = '提示',
        description = '',
        descriptionHtml = '',
        confirmText = '确定',
        cancelText = '取消',
        tone = 'default',
        icon = '',
        onConfirm = null
    } = options;
    const chosenIcon = icon || (tone === 'danger' || tone === 'warn' ? 'warning' : tone === 'success' ? 'checkCircle' : 'info');
    const iconClass = tone === 'danger' ? 'danger' : tone === 'warn' ? 'warn' : '';
    openOverlay(`<div class="dialog">
        <div class="dialog-icon ${iconClass}">${ico(chosenIcon)}</div>
        <h2 class="dialog-title">${esc(title)}</h2>
        <p class="dialog-desc">${descriptionHtml || esc(description)}</p>
        <div class="dialog-actions">
            <button type="button" id="dialogConfirm" class="btn ${tone === 'danger' ? 'btn-danger' : 'btn-outline'}">${esc(confirmText)}</button>
            ${cancelText ? `<button type="button" class="btn btn-ghost" onclick="closeOverlay()">${esc(cancelText)}</button>` : ''}
        </div>
    </div>`, true);
    const confirm = document.getElementById('dialogConfirm');
    confirm.addEventListener('click', () => {
        closeOverlay();
        if (typeof onConfirm === 'function') onConfirm();
    });
}

function openInfoDialog(title, description, buttonText = '知道了', tone = 'warn', icon = '') {
    openConfirmDialog({ title, description, confirmText: buttonText, cancelText: '', tone, icon });
}

function openInputDialog(options) {
    const {
        title = '',
        description = '',
        value = '',
        placeholder = '',
        maxLength = 30,
        confirmText = '保存',
        inputType = 'text',
        onConfirm = null
    } = options;
    openOverlay(`<div class="dialog">
        <h2 class="dialog-title">${esc(title)}</h2>
        ${description ? `<p class="dialog-desc">${esc(description)}</p>` : ''}
        <div class="dialog-content">
            <input type="${inputType}" class="text-input" id="inputDialogValue" maxlength="${maxLength}" value="${esc(value)}" placeholder="${esc(placeholder)}">
        </div>
        <div class="dialog-actions">
            <button type="button" class="btn btn-outline" id="inputDialogConfirm">${esc(confirmText)}</button>
            <button type="button" class="btn btn-ghost" onclick="closeOverlay()">取消</button>
        </div>
    </div>`, true);
    const input = document.getElementById('inputDialogValue');
    const confirm = document.getElementById('inputDialogConfirm');
    setTimeout(() => {
        input.focus();
        input.select();
    }, 80);
    confirm.addEventListener('click', () => {
        const newValue = input.value.trim();
        if (!newValue) {
            showToast('内容不能为空');
            input.focus();
            return;
        }
        closeOverlay();
        if (typeof onConfirm === 'function') onConfirm(newValue);
    });
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            event.preventDefault();
            confirm.click();
        }
    });
}

function openPicker(options) {
    const {
        title = '请选择',
        subtitle = '',
        hint = '',
        columns = [],
        confirmText = '确定',
        onConfirm = null
    } = options;

    const columnMarkup = columns.map((column, columnIndex) => `<div class="wheel-column" data-wheel-column="${columnIndex}" role="listbox" aria-label="${esc(column.ariaLabel || title)}">
        ${column.labels.map((label, index) => `<div class="wheel-item ${index === column.initialIndex ? 'active' : ''}" role="option" data-wheel-value="${index}">${esc(label)}</div>`).join('')}
    </div>`).join('');

    openOverlay(`<div class="picker-panel">
        <div class="picker-header">
            <button type="button" onclick="closeOverlay()">取消</button>
            <div class="picker-title">${esc(title)}</div>
            <button type="button" id="pickerConfirm">${esc(confirmText)}</button>
        </div>
        ${subtitle ? `<p class="picker-subtitle">${esc(subtitle)}</p>` : ''}
        <div class="wheel-wrap">
            <div class="wheel-indicator"></div>
            ${columnMarkup}
        </div>
        ${hint ? `<p class="picker-hint">${esc(hint)}</p>` : ''}
    </div>`);

    const columnElements = Array.from(document.querySelectorAll('[data-wheel-column]'));
    const updateColumnActive = column => {
        const columnIndex = Number(column.dataset.wheelColumn);
        const textsCount = column.querySelectorAll('.wheel-item').length;
        const index = Math.min(textsCount - 1, Math.max(0, Math.round(column.scrollTop / 40)));
        column.querySelectorAll('.wheel-item').forEach((item, itemIndex) => item.classList.toggle('active', itemIndex === index));
    };

    columnElements.forEach((column, columnIndex) => {
        setTimeout(() => {
            column.scrollTop = columns[columnIndex].initialIndex * 40;
            updateColumnActive(column);
        }, 20);
        column.addEventListener('scroll', () => updateColumnActive(column), { passive: true });
        column.querySelectorAll('.wheel-item').forEach((item, itemIndex) => {
            item.addEventListener('click', () => {
                column.scrollTo({ top: itemIndex * 40, behavior: 'smooth' });
            });
        });
    });

    document.getElementById('pickerConfirm').addEventListener('click', () => {
        const indexes = columnElements.map(column => {
            const textsCount = column.querySelectorAll('.wheel-item').length;
            return Math.min(textsCount - 1, Math.max(0, Math.round(column.scrollTop / 40)));
        });
        closeOverlay();
        if (typeof onConfirm === 'function') onConfirm(indexes);
    });
}

function openDurationPicker(options) {
    const {
        title = '使用时长',
        subtitle = '',
        minutes = 30,
        maxMinutes = 1439,
        onConfirm = null,
        hint = ''
    } = options;
    const safeMinutes = Math.min(Math.max(0, Number(minutes) || 0), maxMinutes);
    const hours = [];
    for (let index = 0; index <= Math.floor(maxMinutes / 60); index += 1) {
        const label = `${index}小时`;
        const numericValue = index * 60;
        if (numericValue <= maxMinutes) {
            hours.push({ label, value: index });
        }
    }
    const initialHours = Math.min(hours.length - 1, Math.floor(safeMinutes / 60));
    const minuteLabels = [];
    for (let minute = 0; minute <= 59; minute += 1) {
        minuteLabels.push(`${minute}分钟`);
    }
    openPicker({
        title,
        subtitle,
        hint,
        columns: [
            {
                labels: hours.map(item => item.label),
                initialIndex: initialHours,
                ariaLabel: '小时'
            },
            {
                labels: minuteLabels,
                initialIndex: safeMinutes % 60,
                ariaLabel: '分钟'
            }
        ],
        onConfirm: indexes => {
            const total = indexes[0] * 60 + indexes[1];
            if (typeof onConfirm === 'function') onConfirm(Math.min(total, maxMinutes));
        }
    });
}

function openTimeOfDayPicker(options) {
    const {
        title = '选择时间',
        value = '00:00',
        onConfirm = null
    } = options;
    const total = timeToMinutes(value);
    const hours = Array.from({ length: 24 }, (_, index) => `${index}时`);
    const minutes = Array.from({ length: 60 }, (_, index) => `${pad2(index)}分`);
    openPicker({
        title,
        columns: [
            { labels: hours, initialIndex: Math.floor(total / 60), ariaLabel: '小时' },
            { labels: minutes, initialIndex: total % 60, ariaLabel: '分钟' }
        ],
        onConfirm: indexes => {
            if (typeof onConfirm === 'function') onConfirm(minutesToTime(indexes[0] * 60 + indexes[1]));
        }
    });
}

function openDatePicker(options) {
    const {
        title = '选择出生日期',
        value = '2016-10-07',
        onConfirm = null
    } = options;
    const parts = String(value || '2016-10-07').split('-');
    const year = clampInteger(parts[0], 2000, 2024, 2016);
    const month = clampInteger(parts[1], 1, 12, 10);
    const day = clampInteger(parts[2], 1, 31, 7);
    const years = Array.from({ length: 21 }, (_, index) => 2004 + index);
    const yearIndex = Math.max(0, years.indexOf(year));
    openPicker({
        title,
        columns: [
            { labels: years.map(item => `${item}年`), initialIndex: yearIndex, ariaLabel: '出生年份' },
            { labels: Array.from({ length: 12 }, (_, index) => `${index + 1}月`), initialIndex: month - 1, ariaLabel: '出生月份' },
            { labels: Array.from({ length: 31 }, (_, index) => `${index + 1}日`), initialIndex: day - 1, ariaLabel: '出生日期' }
        ],
        onConfirm: indexes => {
            const selectedYear = years[indexes[0]];
            const selectedMonth = indexes[1] + 1;
            const selectedDay = indexes[2] + 1;
            if (typeof onConfirm === 'function') onConfirm(`${selectedYear}-${pad2(selectedMonth)}-${pad2(selectedDay)}`);
        }
    });
}

function openAppPicker(options) {
    const {
        title = '选取应用',
        subtitle = '',
        apps = TRACKED_APPS.filter(appId => appId !== 'system'),
        selected = [],
        multiple = false,
        allowEmpty = false,
        confirmText = '完成',
        onConfirm = null
    } = options;
    const selectedSet = new Set(multiple ? selected : (selected[0] ? [selected[0]] : []));

    openOverlay(`<div class="overlay-sheet">
        ${sheetHeader(title, subtitle)}
        <div class="app-picker-search">
            ${ico('search')}
            <input type="search" id="appPickerSearch" placeholder="搜索应用" autocomplete="off">
        </div>
        <div class="overlay-content flush" id="appPickerList">
            ${apps.map(appId => `<button type="button" class="option-row" data-app-pick="${appId}">
                ${appIcon(appId)}
                <span class="option-name">${esc(appName(appId))}</span>
                <span class="option-note">${esc(APP_CATALOG[appId]?.category || '')}</span>
                <span class="option-radio">${ico('check')}</span>
            </button>`).join('')}
        </div>
        <div class="overlay-footer">
            <button type="button" class="btn btn-ghost" onclick="closeOverlay()">取消</button>
            <button type="button" class="btn btn-primary" id="appPickerConfirm">${esc(confirmText)}</button>
        </div>
    </div>`);

    const pickButtons = Array.from(document.querySelectorAll('[data-app-pick]'));
    const searchInput = document.getElementById('appPickerSearch');
    const applySelection = () => {
        pickButtons.forEach(button => {
            const appId = button.dataset.appPick;
            button.classList.toggle('selected', selectedSet.has(appId));
            button.querySelector('.option-radio').style.background = selectedSet.has(appId) ? 'var(--primary)' : '';
            button.querySelector('.option-radio').style.color = selectedSet.has(appId) ? '#fff' : '';
            button.querySelector('.option-radio').style.borderColor = selectedSet.has(appId) ? 'var(--primary)' : '';
        });
    };
    applySelection();

    pickButtons.forEach(button => {
        button.addEventListener('click', () => {
            const appId = button.dataset.appPick;
            if (multiple) {
                if (selectedSet.has(appId)) selectedSet.delete(appId);
                else selectedSet.add(appId);
            } else {
                selectedSet.clear();
                selectedSet.add(appId);
            }
            applySelection();
        });
    });

    searchInput.addEventListener('input', () => {
        const keyword = searchInput.value.trim().toLowerCase();
        pickButtons.forEach(button => {
            const name = appName(button.dataset.appPick).toLowerCase();
            button.style.display = !keyword || name.includes(keyword) ? '' : 'none';
        });
    });

    document.getElementById('appPickerConfirm').addEventListener('click', () => {
        if (!selectedSet.size && !allowEmpty) {
            showToast('请选择应用');
            return;
        }
        const result = Array.from(selectedSet);
        closeOverlay();
        if (typeof onConfirm === 'function') onConfirm(result);
    });
}

/* =========================================================
   主题
   ========================================================= */

function getEffectiveTheme() {
    if (state.settings.themeMode === 'dark') return 'dark';
    if (state.settings.themeMode === 'time') {
        const hour = new Date().getHours();
        return hour < 6 || hour >= 18 ? 'dark' : 'light';
    }
    return 'light';
}

function applyTheme() {
    const effective = getEffectiveTheme();
    document.documentElement.setAttribute('data-theme', effective);
    const meta = document.getElementById('themeColorMeta');
    if (meta) meta.setAttribute('content', effective === 'dark' ? '#0B1118' : '#F5F7FB');
}

function setThemeMode(mode) {
    if (!['light', 'dark', 'time'].includes(mode)) return;
    state.settings.themeMode = mode;
    persistState();
    applyTheme();
    renderApp({ keepScroll: true });
    if (mode === 'time') {
        showToast(`已开启跟随时间 · 当前为${getEffectiveTheme() === 'dark' ? '深色' : '浅色'}`);
    } else {
        showToast(mode === 'dark' ? '已切换为深色主题' : '已切换为浅色主题');
    }
}

/* =========================================================
   提示
   ========================================================= */

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* =========================================================
   导航与页面外壳
   ========================================================= */

function renderHeader() {
    const meta = PAGE_META[currentPageId] || { header: 'none' };
    if (meta.header === 'none') return '';

    if (meta.header === 'home') {
        const child = state.child;
        return `<div class="home-header">
            <button type="button" class="home-head-main" onclick="navigateTo('page-child')" aria-label="查看正在守护的孩子">
                <span class="home-head-avatar"><img src="${esc(child.avatar)}" alt="${esc(child.name)}头像"></span>
                <span class="home-head-copy">
                    <span class="home-head-title">您守护的孩子</span>
                    <span class="home-head-name">${esc(child.name)}${state.settings.guardPaused ? ' · 已暂停' : ''}</span>
                </span>
            </button>
            <button type="button" class="icon-btn" aria-label="扫一扫" title="扫一扫" onclick="openScanHelp()">${ico('scan')}</button>
        </div>`;
    }

    if (meta.header === 'root') {
        const action = meta.action === 'notifyRead'
            ? `<button type="button" class="icon-btn" aria-label="全部标记为已读" title="全部标记为已读" onclick="markAllNotificationsRead()">${ico('checkCircle')}</button>`
            : '';
        return `<div class="root-header">
            <h1 class="page-heading"><i class="heading-bar"></i>${esc(meta.heading || meta.title)}</h1>
            <div class="header-action">${action}</div>
        </div>`;
    }

    return `<div class="sub-header">
        <button type="button" class="icon-btn" aria-label="返回" onclick="goBack()">${ico('back')}</button>
        <h1 class="sub-title">${esc(meta.title)}</h1>
        <div></div>
    </div>`;
}

function updateTabBar() {
    const tabBar = document.getElementById('tabBar');
    const isRoot = ROOT_PAGES.includes(currentPageId);
    tabBar.classList.toggle('is-hidden', !isRoot);

    let activeTab = currentTabId;
    Object.keys(TAB_PAGES).forEach(tab => {
        if (TAB_PAGES[tab] === currentPageId) activeTab = tab;
    });

    document.querySelectorAll('.tab-item').forEach(item => {
        item.classList.toggle('active', item.dataset.tab === activeTab);
        item.setAttribute('aria-current', item.dataset.tab === activeTab && isRoot ? 'page' : 'false');
    });

    const unreadCount = state.notifications.filter(item => item.unread).length;
    const badge = document.getElementById('tabBadge');
    if (badge) badge.classList.toggle('show', unreadCount > 0);
}

function renderApp(options = {}) {
    const { keepScroll = false, animate = false } = options;
    const meta = PAGE_META[currentPageId] || { header: 'none', title: '' };
    const header = document.getElementById('appHeader');
    header.className = `app-header${meta.header === 'none' ? ' is-hidden' : ''}`;
    header.innerHTML = renderHeader();

    const content = document.getElementById('appContent');
    const previousScroll = content.scrollTop;
    const renderer = PAGE_RENDERERS[currentPageId];
    content.innerHTML = `<div class="page-body${currentPageId === 'page-home' ? ' fill-home' : ''}${animate ? ' page-enter' : ''}">${renderer ? renderer() : ''}</div>`;

    const tabBar = document.getElementById('tabBar');
    tabBar.classList.toggle('is-hidden', !ROOT_PAGES.includes(currentPageId));
    updateTabBar();

    if (keepScroll) {
        requestAnimationFrame(() => { content.scrollTop = previousScroll; });
    } else {
        content.scrollTop = 0;
    }
}

function isOverlayBusy() {
    return overlayIsOpen || document.querySelector('.overlay.open');
}

function switchTab(tabId) {
    const pageId = TAB_PAGES[tabId];
    if (!pageId) return;
    currentTabId = tabId;
    currentPageId = pageId;
    historyStack = [];
    manualDraft = null;
    editDraft = null;
    closeOverlay();
    renderApp({ animate: true });
}

function navigateTo(pageId) {
    if (!PAGE_RENDERERS[pageId]) return;
    if (currentPageId === 'page-manual-usage' && pageId !== 'page-manual-usage') manualDraft = null;
    historyStack.push(currentPageId);
    currentPageId = pageId;
    closeOverlay();
    renderApp({ animate: true });
}

function goBack() {
    if (currentPageId === 'page-manual-usage') manualDraft = null;
    if (historyStack.length) {
        currentPageId = historyStack.pop();
        if (currentPageId !== 'page-stop-edit' && currentPageId !== 'page-limit-edit') editDraft = null;
        closeOverlay();
        renderApp({ animate: true });
    } else {
        switchTab(currentTabId);
    }
}

/* =========================================================
   首页
   ========================================================= */

function renderHomePage() {
    const total = totalUsage();
    const limit = getDailyLimitForDate();
    const ringMax = limit != null ? Math.max(limit, 1) : Math.max(60, Math.ceil((total + 1) / 60) * 60);
    const ringRatio = Math.min(1, Math.max(0, total / ringMax));
    const ringRadius = 40;
    const ringLength = 2 * Math.PI * ringRadius;
    const ringOffset = ringLength * (1 - ringRatio);
    const ranked = topApps(3);
    const rankMarkup = ranked.length
        ? ranked.map((item, index) => `<button type="button" class="rank-mini-row" onclick="showUsageHint('${item.id}')" title="${esc(appName(item.id))} ${esc(formatDuration(item.total))}">
                ${appIcon(item.id)}
                <span class="rank-mini-name">${esc(appName(item.id))}</span>
                <span class="rank-mini-time ${index === 0 ? 'highlight' : ''}">${esc(formatDuration(item.total))}</span>
            </button>`).join('')
        : '<div class="mini-empty">今天还没有应用使用记录</div>';

    return `<div class="home-page">
        <div class="section-head">
            <i class="section-bar"></i>
            <span class="heading-label">使用状态</span>
        </div>

        <div class="home-hero">
            <img src="${ASSET_PATH}study-hero.svg" alt="卡通孩子在书桌前快乐学习">
        </div>

        <div class="home-stats">
            <section class="stat-card" aria-label="使用时长">
                <span class="pill-label">使用时长</span>
                <div class="ring-wrap">
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                        <circle class="ring-track" cx="50" cy="50" r="${ringRadius}"></circle>
                        <circle class="ring-value" cx="50" cy="50" r="${ringRadius}" stroke-dasharray="${ringLength.toFixed(2)}" stroke-dashoffset="${ringOffset.toFixed(2)}"></circle>
                    </svg>
                    <div class="ring-center">
                        <strong class="ring-number">${total}</strong>
                        <span class="ring-unit">分钟</span>
                    </div>
                </div>
            </section>
            <section class="stat-card" aria-label="视力保护">
                <span class="pill-label">视力保护</span>
                <div class="stat-vision">
                    <span class="vision-badge"><span class="thumb" aria-hidden="true">👍</span>今天表现很棒</span>
                    <div class="vision-count"><strong>0</strong><span>次</span></div>
                </div>
            </section>
        </div>

        <div class="home-mini-grid">
            <section class="mini-card" aria-label="使用排行">
                <span class="pill-label">使用排行</span>
                <div class="mini-rows">${rankMarkup}</div>
            </section>
            <section class="mini-card" aria-label="孩子位置">
                <span class="pill-label">孩子位置</span>
                <div class="location-mini">
                    <span class="location-pin" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M12 2.4C8.1 2.4 5 5.4 5 9.3c0 4.9 7 12.3 7 12.3s7-7.4 7-12.3c0-3.9-3.1-6.9-7-6.9zm0 9.5a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4z"/></svg>
                    </span>
                    <span class="location-text">定位失败，孩子设备网络异常</span>
                </div>
            </section>
        </div>
    </div>`;
}

/* =========================================================
   守护设置
   ========================================================= */

function renderGuardPage() {
    return `<div class="page-body">
        <div class="card list-card guard-settings-card" style="margin-top:12px">
            ${makeRowButton({
                icon: 'device', iconClass: 'blue', title: '设备限额', subtitle: '设置设备的每日可用时长',
                onClick: "navigateTo('page-device-limit')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'apps', iconClass: 'violet', title: '应用限额', subtitle: '限制应用使用时长',
                onClick: "navigateTo('page-app-limit')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'checkSquare', iconClass: 'green', title: '始终允许', subtitle: '设置始终允许的应用',
                onClick: "navigateTo('page-always-allow')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'heart', iconClass: 'red', title: '健康守护', subtitle: '帮助您孩子建立健康使用设备的习惯',
                onClick: "navigateTo('page-health-guard')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'folder', iconClass: 'orange', title: '应用安装许可', subtitle: '限制应用的安装与卸载',
                onClick: "navigateTo('page-install-permission')"
            })}
        </div>
        ${noticeRow('如何使用', '设备限额、应用限额与健康守护会共同生效。停用时间与可用时长的设置也会用于自动更新使用时间。')}
    </div>`;
}

/* =========================================================
   通知
   ========================================================= */

function renderNotifyPage() {
    const unreadCount = state.notifications.filter(item => item.unread).length;
    const visible = state.notifications.filter(item => notifyFilter === 'all' || item.unread);
    const filterLabel = notifyFilter === 'all' ? '全部通知' : '未读通知';
    const listMarkup = visible.length
        ? visible.map(item => `<button type="button" class="notify-card" onclick="showToast('已查看通知')">
                <div class="notify-meta">
                    <span class="notify-who">
                        <span class="avatar"><img src="${esc(state.child.avatar)}" alt=""></span>
                        <span>${esc(state.child.name)}</span>
                    </span>
                    <span class="notify-time-wrap">${item.unread ? '<span class="notify-unread" aria-label="未读"></span>' : ''}${esc(item.time)}</span>
                </div>
                <div class="notify-text">${esc(item.text)}</div>
            </button>`).join('')
        : emptyStateHtml(notifyFilter === 'unread' ? '暂时没有未读通知' : '暂时没有通知', '守护状态与孩子的远程申请会显示在这里。');

    return `<div class="notify-page">
        <div class="filter-row">
            <button type="button" class="filter-button" onclick="openNotifyFilter()">${esc(filterLabel)}${ico('chevronDown')}</button>
            <span class="small muted">${unreadCount ? `${unreadCount} 条未读` : '全部已读'}</span>
        </div>
        <div class="date-label">今天</div>
        ${listMarkup}
        <p class="notice-text">手动调整使用时间不会在通知中心生成消息。</p>
    </div>`;
}

/* =========================================================
   我的
   ========================================================= */

function renderProfilePage() {
    const parent = state.profile;
    const child = state.child;
    return `<div class="page-body profile-page">
        <div class="profile-card">
            <button type="button" class="profile-card-main" onclick="navigateTo('page-profile-edit')" aria-label="编辑个人资料">
                <span class="avatar"><img src="${esc(parent.avatar)}" alt="${esc(parent.name)}的头像"></span>
                <span>
                    <span class="profile-name">${esc(parent.name)}</span>
                    <span class="profile-role">您是家长</span>
                </span>
            </button>
            <button type="button" class="btn btn-outline btn-sm" onclick="openUnbindParentFail()">解除家长角色</button>
        </div>

        <div class="profile-sections">
            <div class="card list-card">
                ${makeRowButton({
                    icon: 'shield', iconClass: 'green', title: '正在守护', subtitle: `查看 ${child.name} 的设备与守护状态`,
                    onClick: "navigateTo('page-guard-active')"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'people', iconClass: 'blue', title: '家庭群组', subtitle: '孩子账号和家庭成员',
                    onClick: "navigateTo('page-family')"
                })}
            </div>

            <div class="card list-card">
                ${makeRowButton({
                    icon: 'bell', iconClass: 'orange', title: '消息通知', subtitle: '接受孩子远程请求及状态变化等消息。',
                    onClick: "openMessageSettings()"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'star', iconClass: 'orange', title: '给我们打分', subtitle: '喜欢就给我们打分鼓励',
                    onClick: "showToast('感谢您的评分！')"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'help', iconClass: 'cyan', title: '使用帮助',
                    onClick: "navigateTo('page-help')"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'feedback', iconClass: 'red', title: '问题反馈',
                    onClick: "navigateTo('page-feedback')"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'refresh', iconClass: 'green', title: '检查更新',
                    sideHtml: 'V4.9.3',
                    onClick: "showToast('已是最新版本')"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'info', iconClass: 'violet', title: '关于',
                    onClick: "navigateTo('page-about')"
                })}
            </div>

            <div class="card list-card">
                ${makeRowButton({
                    icon: 'settings', iconClass: 'blue', title: '设置', subtitle: '主题外观、高级选项与使用时间',
                    onClick: "navigateTo('page-settings')"
                })}
                <div class="divider"></div>
                ${makeRowButton({
                    icon: 'lock', iconClass: 'green', title: '账号与安全',
                    onClick: "navigateTo('page-security')"
                })}
            </div>
        </div>

        <div class="button-wrap bottom-gap">
            <button type="button" class="btn btn-outline btn-block" style="border-color:var(--line-strong);color:var(--text-2)" onclick="showLogoutDialog()">退出账号</button>
        </div>
    </div>`;
}

/* =========================================================
   您守护的孩子 / 正在守护
   ========================================================= */

function renderChildPage() {
    const child = state.child;
    return `<div class="page-body">
        <div class="card list-card" style="margin-top:12px">
            <button type="button" class="list-row" onclick="navigateTo('page-member-child')">
                <span class="avatar md"><img src="${esc(child.avatar)}" alt="${esc(child.name)}头像"></span>
                <span class="row-main">
                    <span class="row-title">${esc(child.name)}</span>
                    <span class="row-sub">vivo账号: ${esc(child.account)}</span>
                </span>
                <span class="row-side"><span class="member-edit-badge">${ico('edit')}</span></span>
            </button>
        </div>

        <p class="hint-text">“${esc(child.name)}”已登录的设备</p>
        <div class="card list-card" style="margin-top:0">
            <div class="list-row">
                <span class="row-icon blue">${ico('device')}</span>
                <span class="row-main">
                    <span class="row-title">${esc(child.device)}</span>
                    <span class="row-sub">${state.settings.guardPaused ? '守护已暂停' : '正在守护中'}</span>
                </span>
                <button type="button" class="btn btn-sm ${state.settings.guardPaused ? 'btn-primary' : 'btn-danger'}" onclick="toggleGuardPaused()">${state.settings.guardPaused ? '继续守护' : '暂停守护'}</button>
            </div>
        </div>
        <p class="notice-text" style="padding:2px 18px 0">数据同步时间: ${esc(child.syncTime)}</p>

        <div class="bottom-actions">
            <button type="button" class="btn btn-danger btn-block" onclick="openGuardRemoveSheet()">解除守护关系</button>
        </div>
        ${noticeRow('关于解除守护', `解除后，${child.name}的账号将失去守护，使用时长与设备限额将不再生效。`)}
    </div>`;
}

function renderGuardActivePage() {
    const child = state.child;
    return `<div class="page-body">
        <div class="card list-card" style="margin-top:12px">
            <button type="button" class="list-row" onclick="navigateTo('page-child')">
                <span class="avatar md"><img src="${esc(child.avatar)}" alt="${esc(child.name)}头像"></span>
                <span class="row-main">
                    <span class="row-title">${esc(child.name)}</span>
                    <span class="row-sub">vivo账号: ${esc(child.account)}</span>
                </span>
                ${chevron()}
            </button>
        </div>
        <div class="card pad">
            <div class="auto-status">
                <i class="status-dot ${state.settings.guardPaused ? 'warn' : 'green'}"></i>
                <strong>${state.settings.guardPaused ? '守护已暂停' : '正在守护中'}</strong>
                <span>${esc(child.device)} · 数据同步于 ${esc(child.syncTime)}</span>
            </div>
        </div>
        <div class="button-wrap bottom-gap">
            <button type="button" class="btn btn-outline btn-block" onclick="openScanHelp()">扫码添加孩子</button>
        </div>
        ${noticeRow('添加孩子', '请让孩子设备打开“设置 > 健康使用设备 > 孩子守护”，使用孩子账号登录后扫描二维码完成绑定。')}
    </div>`;
}

/* =========================================================
   设备限额
   ========================================================= */

function renderDeviceLimitPage() {
    const stop = state.settings.stop;
    const limit = state.settings.dailyLimit;
    return `<div class="page-body">
        <p class="hint-text">到达停用时间段或可用时长用完后将禁用设备，始终允许的应用及电话、信息等基础应用仍可使用。</p>

        <div class="card limit-card ${stop.enabled ? '' : 'disabled'}">
            <div class="limit-head">
                <span class="title">停用时间</span>
                ${makeSwitch(stop.enabled, "togglePath('settings.stop.enabled')", '停用时间')}
            </div>
            <button type="button" class="limit-line" ${stop.enabled ? 'onclick="openStopEditor()"' : ''}>
                <span class="value">${esc(formatStopRange(stop))}</span>
                ${chevron()}
            </button>
            <p class="limit-repeat-note">${esc(formatRepeat(stop.days))}</p>
            <button type="button" class="limit-add" ${stop.enabled ? 'onclick="openStopEditor()"' : ''}>添加停用时间</button>
        </div>

        <div class="card limit-card ${state.settings.limitEnabled ? '' : 'disabled'}">
            <div class="limit-head">
                <span class="title">可用时长</span>
                ${makeSwitch(state.settings.limitEnabled, "togglePath('settings.limitEnabled')", '可用时长')}
            </div>
            <button type="button" class="limit-line" ${state.settings.limitEnabled ? 'onclick="openLimitEditor()"' : ''}>
                <span class="value">每天</span>
                <span class="row-side">${esc(formatDuration(limit))}${chevron()}</span>
            </button>
            <p class="limit-repeat-note">${esc(formatRepeat(state.settings.limitDays))}</p>
            <button type="button" class="limit-add" ${state.settings.limitEnabled ? 'onclick="openLimitEditor()"' : ''}>添加可用时长</button>
        </div>

        ${noticeRow('自动更新使用时间', `自动更新仅在可用时段内随机增加，最高不超过每日可用时长。当前自动更新时段：${allowedWindowDescription(stop)}。`)}
    </div>`;
}

/* =========================================================
   编辑停用时间 / 编辑可用时长
   ========================================================= */

function ensureStopDraft() {
    if (!editDraft || editDraft.mode !== 'stop') {
        editDraft = {
            mode: 'stop',
            start: state.settings.stop.start,
            end: state.settings.stop.end,
            days: normalizeDays(state.settings.stop.days, true)
        };
    }
    return editDraft;
}

function ensureLimitDraft() {
    if (!editDraft || editDraft.mode !== 'limit') {
        editDraft = {
            mode: 'limit',
            minutes: state.settings.dailyLimit,
            days: normalizeDays(state.settings.limitDays, true)
        };
    }
    return editDraft;
}

function renderStopEditPage() {
    const draft = ensureStopDraft();
    return `<header class="action-header">
        <button type="button" class="action" onclick="cancelEditPage()">取消</button>
        <h1>编辑停用时间</h1>
        <button type="button" class="action end" onclick="saveStopEdit()">完成</button>
    </header>
    <div class="page-body">
        <p class="hint-text">停用时间内孩子设备将被禁用，始终允许的应用及电话、信息等基础应用仍可使用。</p>
        <div class="card limit-edit" style="margin-top:0">
            <button type="button" class="list-row" onclick="openStopTimePicker('start')">
                <span class="row-main"><span class="row-title">停用开始</span></span>
                <span class="row-side">${esc(draft.start)}${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="openStopTimePicker('end')">
                <span class="row-main"><span class="row-title">停用结束</span></span>
                <span class="row-side">${esc(draft.end)}${chevron()}</span>
            </button>
        </div>
        <div class="limit-repeat-card">
            <span class="repeat-label">重复</span>
            <div class="repeat-content">
                <span class="repeat-text">${esc(formatRepeat(draft.days))}</span>
                <div class="day-chips">
                    ${DAY_CHARS.map((character, index) => `<button type="button" class="day-chip ${draft.days[index] ? 'active' : ''}" onclick="toggleStopDraftDay(${index})" aria-label="周${character}" aria-pressed="${draft.days[index] ? 'true' : 'false'}">${character}</button>`).join('')}
                </div>
            </div>
        </div>
        <p class="notice-text">停用开始和结束时间相同时，不会生成停用时间段。跨越零点时会自动显示为“次日”。</p>
    </div>`;
}

function renderLimitEditPage() {
    const draft = ensureLimitDraft();
    return `<header class="action-header">
        <button type="button" class="action" onclick="cancelEditPage()">取消</button>
        <h1>编辑可用时长</h1>
        <button type="button" class="action end" onclick="saveLimitEdit()">完成</button>
    </header>
    <div class="page-body">
        <p class="hint-text">可用时长是孩子每天可以使用设备的总时长，也是自动更新使用时间的最高上限。</p>
        <div class="card limit-edit" style="margin-top:0">
            <button type="button" class="list-row" onclick="openLimitDurationPicker()">
                <span class="row-main"><span class="row-title">可用时长</span></span>
                <span class="row-side">${esc(formatDuration(draft.minutes))}${chevron()}</span>
            </button>
        </div>
        <div class="limit-repeat-card">
            <span class="repeat-label">重复</span>
            <div class="repeat-content">
                <span class="repeat-text">${esc(formatRepeat(draft.days))}</span>
                <div class="day-chips">
                    ${DAY_CHARS.map((character, index) => `<button type="button" class="day-chip ${draft.days[index] ? 'active' : ''}" onclick="toggleLimitDraftDay(${index})" aria-label="周${character}" aria-pressed="${draft.days[index] ? 'true' : 'false'}">${character}</button>`).join('')}
                </div>
            </div>
        </div>
        <p class="notice-text">“重复”控制适用日期。今日未包含在重复日期内时，不限制当日可用时长上限。</p>
    </div>`;
}

/* =========================================================
   应用限额 / 始终允许
   ========================================================= */

function renderAppLimitPage() {
    const limits = state.settings.appLimits;
    if (!limits.length) {
        return `<div class="page-body">
            <p class="hint-text">设置应用每日使用时长，超出后将限制使用，需要授权才能继续使用。</p>
            ${emptyStateHtml('暂无应用限额', '可以为容易沉迷的应用设置每日可使用时长。')}
            <div class="centered-tools">
                <button type="button" class="btn btn-outline" onclick="openLimitAppPicker()">添加限额</button>
            </div>
        </div>`;
    }

    return `<div class="page-body">
        <p class="hint-text">设置应用每日使用时长，超出后将限制使用，需要授权才能继续使用。</p>
        <div class="card list-card" style="margin-top:0">
            ${limits.map((item, index) => `<button type="button" class="list-row" onclick="openLimitActions(${index})">
                ${appIcon(item.appId)}
                <span class="row-main">
                    <span class="row-title">${esc(appName(item.appId))}</span>
                    <span class="row-sub">每天 ${esc(formatDuration(item.minutes))}</span>
                </span>
                ${chevron()}
            </button>${index < limits.length - 1 ? '<div class="divider"></div>' : ''}`).join('')}
        </div>
        <div class="button-wrap center-button">
            <button type="button" class="btn btn-outline" onclick="openLimitAppPicker()">添加限额</button>
        </div>
    </div>`;
}

function renderAlwaysAllowPage() {
    const allowed = state.settings.alwaysAllow;
    const listMarkup = allowed.length
        ? allowed.map((appId, index) => `<button type="button" class="list-row" onclick="openAlwaysAllowRemove('${appId}')">
                ${appIcon(appId)}
                <span class="row-main"><span class="row-title">${esc(appName(appId))}</span></span>
                ${chevron()}
            </button>${index < allowed.length - 1 ? '<div class="divider"></div>' : ''}`).join('')
        : '<div class="empty-state compact"><p class="empty-desc">还没有始终允许的应用。添加后，这些应用不受设备限额与应用限额约束。</p></div>';

    return `<div class="page-body">
        <p class="hint-text">添加为始终允许的应用不受设备限额、应用限额的约束，电话、信息等系统应用默认开启。</p>
        <div class="section-head inside"><span class="heading-label">始终允许的应用</span></div>
        <div class="card list-card" style="margin-top:0">${listMarkup}</div>
        <div class="button-wrap">
            <button type="button" class="btn btn-outline btn-block" onclick="openSelectAllowApps()">选取应用</button>
        </div>
    </div>`;
}

/* =========================================================
   健康守护
   ========================================================= */

const HEALTH_ITEMS = [
    { key: 'eye', title: '护眼模式', desc: '减少蓝光刺激，保护眼睛，缓解视觉疲劳。' },
    { key: 'light', title: '光线提醒', desc: '当环境光过亮、过暗，提醒到正常光线下使用。' },
    { key: 'walking', title: '走路看屏幕提醒', desc: '边走路边玩时，发出提醒。' },
    { key: 'shaking', title: '抖动环境提醒', desc: '长时间在抖动环境使用时，发出提醒。' },
    { key: 'lying', title: '躺着看屏幕提醒', desc: '平躺或侧躺看屏幕时，发出提醒。' },
    { key: 'rest', title: '休息提醒', desc: '连续使用设备一定时间后，默认提醒休息10分钟。' }
];

function renderHealthGuardPage() {
    const health = state.settings.health;
    return `<div class="page-body">
        <p class="hint-text">当孩子处于不健康的环境或以不健康的姿势使用时，将会及时提醒孩子。</p>

        <div class="setting-card">
            ${HEALTH_ITEMS.map((item, index) => `<div class="setting-row">
                <div class="setting-row-main">
                    <span class="setting-title">${esc(item.title)}</span>
                    <span class="setting-desc">${esc(item.desc)}</span>
                </div>
                ${makeSwitch(Boolean(health[item.key]), `togglePath('settings.health.${item.key}')`, item.title)}
            </div>${index < HEALTH_ITEMS.length - 1 ? '' : ''}`).join('')}
        </div>

        <div class="card list-card">
            <button type="button" class="list-row" onclick="openContinuousPicker()">
                <span class="row-main"><span class="row-title">连续使用时长</span></span>
                <span class="row-side">${esc(formatDuration(state.settings.continuousUse))}${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="openRestPicker()">
                <span class="row-main"><span class="row-title">单次休息时长</span></span>
                <span class="row-side">${esc(formatDuration(state.settings.restTime))}${chevron()}</span>
            </button>
        </div>
    </div>`;
}

/* =========================================================
   应用安装许可
   ========================================================= */

function renderInstallPermissionPage() {
    const install = state.settings.install;
    return `<div class="page-body">
        <p class="hint-text">设置为不允许则限制孩子安装/卸载应用，需要输入健康使用设备密码或发送远程申请家长同意后才可完成安装/卸载应用。</p>
        <div class="card list-card" style="margin-top:0">
            <button type="button" class="list-row" onclick="openInstallPermission('install')">
                <span class="row-main"><span class="row-title">安装应用</span></span>
                <span class="row-side">${install.install ? '允许' : '<span class="danger">不允许</span>'}${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="openInstallPermission('uninstall')">
                <span class="row-main"><span class="row-title">卸载应用</span></span>
                <span class="row-side">${install.uninstall ? '允许' : '<span class="danger">不允许</span>'}${chevron()}</span>
            </button>
        </div>
        <p class="notice-text">若孩子的设备“设置”>“健康使用设备”存在“应用安装许可”设置项，则孩子设备支持此功能。</p>
    </div>`;
}

/* =========================================================
   编辑资料 / 设置 / 高级选项
   ========================================================= */

function renderEditProfilePage() {
    const parent = state.profile;
    return `<div class="page-body edit-profile">
        <div class="card list-card">
            <button type="button" class="edit-profile-row" onclick="openAvatarSheet()">
                <span class="label">头像</span>
                <span class="value"><span class="avatar sm"><img src="${esc(parent.avatar)}" alt=""></span>${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="edit-profile-row" onclick="openNicknameEditor()">
                <span class="label">昵称</span>
                <span class="value">${esc(parent.name)}${chevron()}</span>
            </button>
        </div>
        ${noticeRow('编辑资料', '头像与昵称仅保存在当前浏览器中，不会上传到服务器。')}
    </div>`;
}

function renderSettingsPage() {
    const mode = state.settings.themeMode;
    const effective = getEffectiveTheme();
    const currentDescription = mode === 'time'
        ? `跟随时间 · 06:00–18:00 浅色，18:00–06:00 深色 · 当前为${effective === 'dark' ? '深色' : '浅色'}`
        : `当前固定为${mode === 'dark' ? '深色' : '浅色'}主题`;

    const choices = [
        { mode: 'time', label: '跟随时间', icon: 'time' },
        { mode: 'light', label: '浅色', icon: 'sun' },
        { mode: 'dark', label: '深色', icon: 'moon' }
    ];

    return `<div class="page-body">
        <div class="settings-section-title">外观主题</div>
        <div class="card" style="padding-top:3px">
            <div class="theme-choice-grid">
                ${choices.map(choice => `<button type="button" class="theme-choice ${mode === choice.mode ? 'active' : ''}" onclick="setThemeMode('${choice.mode}')" aria-pressed="${mode === choice.mode ? 'true' : 'false'}">
                    <span class="theme-choice-icon">${ico(choice.icon)}</span>
                    <span>${esc(choice.label)}</span>
                </button>`).join('')}
            </div>
            <p class="theme-current">${esc(currentDescription)}</p>
        </div>

        <div class="settings-section-title">使用与守护</div>
        <div class="card list-card">
            ${makeRowButton({
                icon: 'time', iconClass: 'green', title: '高级选项', subtitle: '自动更新、手动调整使用时间',
                onClick: "navigateTo('page-advanced')"
            })}
        </div>
        <div class="settings-section-title">通知</div>
        <div class="card list-card">
            ${makeRowButton({
                icon: 'bell', iconClass: 'orange', title: '通知中心', subtitle: unreadNotificationsCount() ? `${unreadNotificationsCount()} 条未读通知` : '全部已读',
                onClick: "switchTab('notify')"
            })}
        </div>
        ${noticeRow('本地保存', '主题、使用时间与手动校准结果保存在当前浏览器。手动调整使用时间不会推送到通知中心。')}
    </div>`;
}

function renderAdvancedPage() {
    const auto = getAutoStatus();
    const total = totalUsage();
    const limit = getDailyLimitForDate();
    const manualSide = state.usage.manualOverride
        ? '<span class="pill-label warn">手动优先</span>'
        : '';
    return `<div class="page-body">
        <div class="settings-section-title">使用时间</div>
        <div class="setting-card">
            <div class="setting-row">
                <div class="setting-row-main">
                    <span class="setting-title">自动更新使用时间</span>
                    <span class="setting-desc">${esc(auto.desc)}</span>
                </div>
                ${makeSwitch(state.settings.autoUpdate, 'toggleAutoUpdate()', '自动更新使用时间')}
            </div>
            <div class="setting-row">
                <div class="setting-row-main">
                    <div class="auto-status">
                        <i class="status-dot ${auto.tone}"></i>
                        <strong>${esc(auto.title)}</strong>
                        <span>当前共 ${formatDuration(total)}${limit != null ? ` / ${formatDuration(limit)}` : ''}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="card list-card">
            ${makeRowButton({
                icon: 'edit', iconClass: 'blue', title: '手动调整使用时间', subtitle: '可按应用与使用阶段设置，保存后覆盖自动生成的今日使用时间',
                onClick: "openManualUsage()",
                sideHtml: manualSide
            })}
        </div>

        <div class="note-card">
            ${ico('info')}
            <span><strong>规则说明</strong><br>自动更新只在可用时段内随机增加，最高不超过设置好的每日可用时长。手动调整权限最高，保存后将完整覆盖当天自动更新生成的累计值；自动更新不会覆盖手动结果。手动调整与自动更新都不会在通知中心生成消息。</span>
        </div>
    </div>`;
}

/* =========================================================
   手动调整使用时间
   ========================================================= */

function normalizeManualDraft() {
    const base = normalizeUsageApps(manualDraft || state.usage.apps);
    manualDraft = base;
    if (!APP_CATALOG[manualAppId]) manualAppId = 'bilibili';
    if (!PHASE_MAP[manualPhaseId]) manualPhaseId = 'morning';
}

function manualLimits() {
    const limit = getDailyLimitForDate();
    return { limit, total: totalUsage(manualDraft || state.usage.apps) };
}

function renderManualUsagePage() {
    if (!manualDraft) manualDraft = clone(state.usage.apps);
    normalizeManualDraft();
    const draft = manualDraft;
    const actualTotal = totalUsage();
    const draftTotal = totalUsage(draft);
    const limit = getDailyLimitForDate();
    const remaining = limit == null ? null : limit - draftTotal;
    const progressWidth = limit != null && limit > 0
        ? Math.min(100, Math.round((draftTotal / limit) * 100))
        : (draftTotal > 0 ? 100 : 0);
    const auto = getAutoStatus();
    const limitText = limit == null ? '今日未设置每日上限' : `每日可用 ${formatDuration(limit)}`;
    const remainingText = limit == null
        ? '自动更新按设置的时间段运行'
        : (remaining >= 0 ? `剩余 ${formatDuration(remaining)}` : `超出 ${formatDuration(Math.abs(remaining))}`);
    const selectedValue = Number(draft[manualAppId]?.[manualPhaseId]) || 0;
    const selectedAppTotal = appTotal(manualAppId, draft);
    const appIds = TRACKED_APPS.slice();
    const summaryIds = appIds.slice().sort((a, b) => {
        const diff = appTotal(b, draft) - appTotal(a, draft);
        if (diff !== 0) return diff;
        return appIds.indexOf(a) - appIds.indexOf(b);
    });

    const appOptions = appIds.map(appId => `<option value="${appId}" ${appId === manualAppId ? 'selected' : ''}>${esc(appName(appId))}（今日 ${formatDuration(appTotal(appId, draft))}）</option>`).join('');

    return `<div class="manual-page">
        <div class="usage-summary-card">
            <div class="usage-summary-label">
                <span>今日使用时长</span>
                <span class="pill-label ${state.usage.manualOverride ? 'warn' : 'soft'}">${state.usage.manualOverride ? '手动校准' : '自动更新'}</span>
            </div>
            <div class="usage-summary-main">
                <strong id="manualDraftTotal">${draftTotal}</strong>
                <span>分钟</span>
            </div>
            <div class="usage-progress"><i id="manualProgressFill" style="width:${progressWidth}%"></i></div>
            <div class="usage-summary-foot">
                <span>${limit == null ? esc(limitText) : `可用 ${esc(formatDuration(limit))}`}</span>
                <b id="manualDraftRemaining">${esc(remainingText)}</b>
            </div>
            ${state.usage.manualOverride ? `<div class="override-note">${ico('alert')}<div>当前为手动校准，自动更新已暂停。手动调整优先于自动更新。<button type="button" onclick="restoreAutoUpdate()">恢复自动更新</button></div></div>` : ''}
        </div>

        <div class="setting-card">
            <div class="setting-row">
                <div class="setting-row-main">
                    <span class="setting-title">自动更新使用时间</span>
                    <span class="setting-desc">${esc(auto.desc)}</span>
                </div>
                ${makeSwitch(state.settings.autoUpdate, 'toggleAutoUpdate()', '自动更新使用时间')}
            </div>
            <div class="setting-row">
                <div class="auto-status">
                    <i class="status-dot ${auto.tone}"></i>
                    <strong>${esc(auto.title)}</strong>
                    <span>${esc(allowedWindowDescription(state.settings.stop))}</span>
                </div>
            </div>
        </div>

        <div class="manual-editor">
            <h3 class="editor-title">选择应用与阶段</h3>
            <p class="editor-hint">手动选择应用与使用阶段并设置时长，保存后会把当天所有使用数据完整替换为本次手动结果。</p>

            <label class="field-label" for="manualAppSelect">应用</label>
            <div class="select-wrap">
                <select id="manualAppSelect" class="manual-app-select" onchange="setManualApp(this.value)">${appOptions}</select>
                ${ico('chevronDown')}
            </div>

            <span class="field-label">阶段</span>
            <div class="phase-grid">
                ${PHASES.map(phase => `<button type="button" class="phase-btn ${phase.id === manualPhaseId ? 'active' : ''}" onclick="setManualPhase('${phase.id}')" aria-pressed="${phase.id === manualPhaseId ? 'true' : 'false'}">
                    <strong>${esc(phase.label)}</strong>
                    <span>${esc(phase.range)}</span>
                </button>`).join('')}
            </div>

            <div class="phase-current">
                <b>${esc(appName(manualAppId))}</b> · ${esc(PHASE_MAP[manualPhaseId].label)}（${esc(PHASE_MAP[manualPhaseId].range)}）当前 <span id="manualCellCurrent">${selectedValue}</span> 分钟，此应用今日合计 <span id="manualAppInlineTotal">${selectedAppTotal}</span> 分钟。
            </div>

            <label class="field-label" for="manualNumberInput">使用时长</label>
            <div class="duration-stepper">
                <button type="button" class="step-btn" aria-label="减少5分钟" onclick="manualStepValue(-5)">−</button>
                <div class="duration-input-wrap">
                    <input id="manualNumberInput" type="number" min="0" max="1440" value="${selectedValue}" inputmode="numeric" oninput="manualNumberInput(this.value)" onblur="manualNumberBlur(this)">
                    <span>分钟</span>
                </div>
                <button type="button" class="step-btn" aria-label="增加5分钟" onclick="manualStepValue(5)">+</button>
            </div>
            <div class="duration-quick">
                ${[5, 10, 15, 20, 30, 45, 60].map(value => `<button type="button" class="quick-chip ${selectedValue === value ? 'active' : ''}" onclick="manualQuickSet(${value})">${value}分钟</button>`).join('')}
            </div>

            <div class="manual-button-row">
                <button type="button" class="btn btn-sm btn-outline" onclick="manualClearCell()">清零此阶段</button>
                <button type="button" class="btn btn-sm btn-ghost" onclick="manualResetDraft()">放弃修改</button>
            </div>
        </div>

        <div class="button-wrap">
            <button type="button" class="btn btn-primary btn-block" onclick="saveManualUsage()">保存并应用到全部页面</button>
        </div>

        <div class="card list-card">
            <div class="section-head inside" style="padding-bottom:8px">
                <span class="heading-label">今日应用时长</span>
                <span class="heading-aside">合计 <b id="manualSummaryTotal">${draftTotal}</b> 分钟</span>
            </div>
            <div class="manual-summary-list">
                ${summaryIds.map((appId, index) => `<button type="button" class="manual-app-row" onclick="selectManualApp('${appId}')">
                    ${appIcon(appId)}
                    <span class="name">${esc(appName(appId))}</span>
                    <span class="total ${appTotal(appId, draft) === 0 ? 'zero' : ''}" data-manual-app-total="${appId}">${formatDuration(appTotal(appId, draft))}</span>
                </button>${index < summaryIds.length - 1 ? '<div class="divider" style="margin:0 16px"></div>' : ''}`).join('')}
            </div>
        </div>

        <div class="record-card">
            <h3 class="record-title">调整记录</h3>
            <p class="record-hint">仅记录手动调整，保存在当前页面；不会推送到通知中心。</p>
            ${state.usage.manualRecords.length
                ? state.usage.manualRecords.slice(0, 5).map(record => `<div class="record-row"><strong>${esc(String(record.at || '').slice(11, 16) || '今天')}</strong><span>${esc(record.text)}</span></div>`).join('')
                : '<div class="record-empty">还没有手动调整记录</div>'}
        </div>

        <p class="notice-text">自动更新会按设置的使用时间段运行，最高不超过每日可用时长。手动保存后，会以手动结果完整覆盖自动生成的当天累计值。</p>
    </div>`;
}

/* =========================================================
   家庭群组与成员信息
   ========================================================= */

function renderFamilyPage() {
    const parent = state.profile;
    const child = state.child;
    return `<div class="page-body">
        <div class="card list-card" style="margin-top:12px">
            <button type="button" class="list-row" onclick="navigateTo('page-member-parent')">
                <span class="avatar md"><img src="${esc(parent.avatar)}" alt="${esc(parent.name)}头像"></span>
                <span class="row-main">
                    <span class="row-title">${esc(parent.name)} <span class="muted">(我)</span></span>
                    <span class="row-sub">${esc(state.family.parentRole)}</span>
                </span>
                ${chevron()}
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="navigateTo('page-member-child')">
                <span class="avatar md"><img src="${esc(child.avatar)}" alt="${esc(child.name)}头像"></span>
                <span class="row-main">
                    <span class="row-title">${esc(child.name)}</span>
                    <span class="row-sub">${esc(child.role)}</span>
                </span>
                <span class="row-side"><span class="${state.settings.guardPaused ? 'danger' : 'green'}">${state.settings.guardPaused ? '已暂停' : '守护中'}</span></span>
                ${chevron()}
            </button>
            <div class="divider"></div>
            <button type="button" class="family-add" onclick="openInviteFamily()">${ico('plus')}邀请家人</button>
        </div>
        ${noticeRow('家庭群组', '邀请家人加入后，可以一起查看孩子的使用情况并管理守护设置。')}
    </div>`;
}

function renderMemberParentPage() {
    const parent = state.profile;
    return `<div class="page-body">
        <div class="member-head">
            <span class="avatar lg"><img src="${esc(parent.avatar)}" alt="${esc(parent.name)}头像"></span>
            <div>
                <div class="member-name">${esc(parent.name)} (我)</div>
                <div class="member-account">vivo账号: 189******96</div>
            </div>
        </div>
        <div class="card list-card">
            <div class="list-row">
                <span class="row-main"><span class="row-title">角色</span></span>
                <span class="row-side">${esc(state.family.parentRole)}</span>
            </div>
        </div>
        <div class="danger-button-wrap">
            <button type="button" class="btn btn-danger btn-block" onclick="openDisbandGroupDialog()">解散群组</button>
        </div>
    </div>`;
}

function renderMemberChildPage() {
    const child = state.child;
    return `<div class="page-body">
        <div class="member-head">
            <span class="avatar lg"><img src="${esc(child.avatar)}" alt="${esc(child.name)}头像"></span>
            <div>
                <div class="member-name">${esc(child.name)}</div>
                <div class="member-account">vivo账号: ${esc(child.account)}</div>
            </div>
        </div>
        <div class="card list-card">
            <button type="button" class="list-row" onclick="openRemarkEditor()">
                <span class="row-main"><span class="row-title">备注名</span></span>
                <span class="row-side">${esc(child.note || '未设置')}${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="openRoleSheet()">
                <span class="row-main"><span class="row-title">角色</span></span>
                <span class="row-side">${esc(child.role)}${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="pickChildBirthdate()">
                <span class="row-main"><span class="row-title">出生日期</span></span>
                <span class="row-side">${esc(child.birthdate)}${chevron()}</span>
            </button>
            <div class="divider"></div>
            <button type="button" class="list-row" onclick="openGenderSheet()">
                <span class="row-main"><span class="row-title">性别</span></span>
                <span class="row-side">${esc(child.gender)}${chevron()}</span>
            </button>
        </div>
        <div class="danger-button-wrap">
            <button type="button" class="btn btn-danger btn-block" onclick="openRemoveMemberSheet()">移出群组</button>
        </div>
    </div>`;
}

/* =========================================================
   账号与安全 / 账号申诉 / 冻结 / 注销
   ========================================================= */

function renderSecurityPage() {
    return `<div class="page-body">
        <div class="security-extra-label">账号与安全</div>
        <div class="card list-card" style="margin-top:0">
            ${makeRowButton({
                icon: 'info', iconClass: 'blue', title: 'vivo号', sideHtml: 'vid_06894ul65508',
                onClick: "showToast('vivo号不可修改')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'lock', iconClass: 'orange', title: '修改密码',
                onClick: "openPasswordInfo()"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'phone', iconClass: 'green', title: '手机号', sideHtml: '189******96',
                onClick: "showToast('更换手机号')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'folder', iconClass: 'cyan', title: '安全邮箱', sideHtml: '<span class="accent">未设置</span>',
                onClick: "openEmailInfo()"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'help', iconClass: 'violet', title: '密保问题', sideHtml: '<span class="accent">未设置</span>',
                onClick: "openQuestionInfo()"
            })}
        </div>

        <div class="security-extra-label">更多安全服务</div>
        <div class="card list-card" style="margin-top:0">
            ${makeRowButton({
                icon: 'shield', iconClass: 'blue', title: '账号申诉', subtitle: '帮助修改账号信息、解除账号封禁等',
                onClick: "navigateTo('page-appeal')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'lock', iconClass: 'orange', title: '冻结账号', subtitle: '账号出现安全风险，紧急冻结',
                onClick: "navigateTo('page-freeze')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'trash', iconClass: 'red', title: '注销账号', subtitle: '停止使用本账号并删除全部账号数据',
                onClick: "navigateTo('page-cancel-account')"
            })}
        </div>
    </div>`;
}

const APPEAL_ITEMS = [
    { icon: 'lock', text: '找回密码' },
    { icon: 'phone', text: '修改手机号' },
    { icon: 'info', text: '账号资料' },
    { icon: 'shield', text: '账号被盗' },
    { icon: 'apps', text: '实名认证' },
    { icon: 'alert', text: '账号封禁' }
];

function renderAppealPage() {
    return `<div class="page-body article-page">
        <h2 class="article-title">账号申诉说明</h2>
        <p>当账号出现安全风险或无法登录时，可以按照页面指引提交申诉。请根据实际情况选择申诉类型，并准备必要的账号证明材料。</p>
        <div class="article-section-title">账号安全申诉</div>
        <div class="appeal-grid">
            ${APPEAL_ITEMS.map(item => `<div class="appeal-grid-item">${ico(item.icon)}<span>${esc(item.text)}</span></div>`).join('')}
        </div>
        <p>每个账号每天可提交有限次申诉。提交后请留意处理结果，申诉期间请保持联系方式畅通。</p>
        <div class="article-section-title">账号封禁申诉</div>
        <div class="appeal-card">
            <span class="row-icon red">${ico('alert')}</span>
            <span class="row-main">
                <span class="row-title">解除账号封禁</span>
                <span class="row-sub">请准备账号信息与相关说明后发起申诉。</span>
            </span>
        </div>
        <div class="button-wrap" style="padding-left:0;padding-right:0">
            <button type="button" class="btn btn-primary btn-block" onclick="startAppeal()">开始申诉</button>
        </div>
    </div>`;
}

function renderFreezePage() {
    return `<div class="page-body">
        <div class="freeze-visual">
            <div class="freeze-icon">${ico('lock')}</div>
            <div class="freeze-phone">189******96</div>
            <p class="freeze-desc">账号出现安全风险时，可以紧急冻结账号，防止他人继续登录。冻结后需要验证身份才能解冻。</p>
        </div>
        <div class="button-wrap">
            <button type="button" class="btn btn-outline btn-block" onclick="startFreeze()">开始冻结</button>
        </div>
    </div>`;
}

function renderCancelAccountPage() {
    return `<div class="page-body article-page">
        <h2 class="article-title">vivo账号注销须知</h2>
        <p>注销后，可能会导致您使用vivo服务有以下影响。请务必仔细阅读：</p>
        <div class="article-section-title">${ico('lock')}服务访问限制</div>
        <p>无法再使用vivo账号访问官方服务（云服务、查找、应用商店、游戏中心、浏览器、钱包、i音乐、i主题、vivo官网、商城等）或第三方应用或游戏。</p>
        <div class="article-section-title">${ico('person')}永久清除或匿名化个人信息数据</div>
        <p>该账号下您添加或绑定的任何个人数据将被清除或匿名化处理（个人信息、云服务数据、原子笔记、云盘资料、会员等级、游戏VIP、交易记录、商城订单、售后订单、好友信息、小说书架、已购书籍、发帖记录、关注、评论、收藏信息、自建歌单等），数据永久删除无法找回。</p>
        <div class="article-section-title">${ico('info')}虚拟资产清零</div>
        <p>请在注销前，确认您已消耗完成或自愿放弃该账号下的虚拟资产信息（积分、V钻、会员权益、会员礼包、优惠券、代金券、游戏礼包、游戏礼券、游戏角色、商城活动红包、商城换新鼓励金、兑换码、金豆、下载资源、已购资源等）。</p>
        <div class="article-warning"><strong>温馨提醒：</strong><br>1. 请知悉，账号注销不代表当前账号在注销前的使用行为和相关责任得到豁免或减轻；<br>2. 注销申请提交后，请留意账号相关的处理结果。</div>
        <div class="button-wrap" style="padding-left:0;padding-right:0;padding-top:22px">
            <button type="button" class="btn btn-danger-solid btn-block" onclick="confirmCancelAccount()">确认注销</button>
        </div>
    </div>`;
}

/* =========================================================
   使用帮助 / 关于 / 反馈 / 在线客服
   ========================================================= */

const HELP_ARTICLES = [
    {
        title: '家长远程管控孩子设备',
        desc: '查看孩子使用情况，设置设备限额、应用限额与停用时间。',
        icon: 'device',
        color: 'blue',
        content: `<p>家长端可以远程查看孩子设备的使用情况，并设置每日可用时长、应用限额、始终允许应用和停用时间。</p><h3>设备限额</h3><p>到达停用时间段或每日可用时长用完后，孩子的设备将被禁用，始终允许的应用及电话、信息等基础应用仍可使用。</p><h3>自动更新与手动调整</h3><p>自动更新会在设置好的可用时间段内随机增加使用时长，最高不超过每日可用时长。手动调整入口位于“我的 > 设置 > 高级选项 > 手动调整使用时间”。</p>`
    },
    {
        title: '家长绑定孩子账号',
        desc: '扫码添加孩子，加入家庭群组共同守护。',
        icon: 'qr',
        color: 'green',
        content: `<p>请让孩子设备打开“设置 > 健康使用设备 > 孩子守护”，使用孩子账号登录并选择“我是孩子”，然后由家长端扫描孩子设备上的二维码完成绑定。</p><p>绑定成功后，孩子会出现在家长端的家庭群组中，孩子的设备使用情况也会同步显示。</p>`
    },
    {
        title: '孩子守护常见问题',
        desc: '定位失败、数据不同步等常见问题排查。',
        icon: 'help',
        color: 'cyan',
        content: `<h3>定位失败怎么办？</h3><p>请确认孩子设备已联网，并已开启定位权限。若孩子设备处于无网络环境，位置信息可能无法更新。</p><h3>数据没有更新？</h3><p>请检查孩子设备是否在线，并稍等片刻让数据完成同步。也可以前往孩子设备页查看最近数据同步时间。</p>`
    },
    {
        title: '视力保护提醒',
        desc: '护眼模式、光线、姿势与休息提醒说明。',
        icon: 'heart',
        color: 'red',
        content: `<p>健康守护包含护眼模式、光线提醒、走路看屏幕提醒、抖动环境提醒、躺着看屏幕提醒与休息提醒。</p><p>连续使用时长与单次休息时长可以分别设置。当孩子连续使用设备达到设定时长后，会提醒孩子休息。</p>`
    },
    {
        title: '家庭群组',
        desc: '邀请家人一起守护，管理家庭成员。',
        icon: 'people',
        color: 'orange',
        content: `<p>在家庭群组中，家长可以邀请其他家人加入，共同查看孩子的使用情况并参与守护。</p><p>家庭群主可以管理家庭成员。移除孩子前，请确认该孩子已不再需要被守护。</p>`
    },
    {
        title: '孩子账号解绑',
        desc: '更换设备或解除守护关系前的注意事项。',
        icon: 'refresh',
        color: 'violet',
        content: `<p>解除守护关系后，孩子账号将不再受当前家长的设备限额、应用限额与停用时间约束。</p><p>如需更换孩子设备，请先在“您守护的孩子”中解除守护关系，再使用新设备重新绑定。</p>`
    }
];

function renderHelpPage() {
    return `<div class="page-body">
        <div class="help-hero">
            <img src="${ASSET_PATH}help-hero.svg" alt="孩子在绿色花园里阅读学习的卡通插画">
        </div>
        <div class="card list-card help-list">
            ${HELP_ARTICLES.map((article, index) => `<button type="button" class="list-row" onclick="openHelpArticle(${index})">
                <span class="row-icon ${article.color}">${ico(article.icon)}</span>
                <span class="row-main">
                    <span class="row-title">${esc(article.title)}</span>
                    <span class="row-sub clamp-2">${esc(article.desc)}</span>
                </span>
                ${chevron()}
            </button>${index < HELP_ARTICLES.length - 1 ? '<div class="divider"></div>' : ''}`).join('')}
        </div>
        <div class="card list-card">
            ${makeRowButton({
                icon: 'headset', iconClass: 'green', title: '在线客服', subtitle: '智能客服小V在线解答',
                onClick: "navigateTo('page-support')"
            })}
        </div>
        <p class="notice-text">如问题仍未解决，可拨打客服热线 95033。</p>
    </div>`;
}

function renderAboutPage() {
    return `<div class="page-body">
        <div class="about-brand">
            <div class="about-icon"><img src="${ASSET_PATH}icon.png" alt="孩子守护官方绿色图标"></div>
            <h2 class="about-name">孩子守护</h2>
            <p class="about-version">版本: V4.9.3</p>
        </div>
        <div class="card list-card">
            ${makeRowButton({
                icon: 'headset', iconClass: 'green', title: '客服热线', sideHtml: '95033',
                onClick: "openHotlineInfo()"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'info', iconClass: 'blue', title: '个人信息收集清单',
                onClick: "showToast('查看个人信息收集清单')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'info', iconClass: 'cyan', title: '个人信息第三方收集清单',
                onClick: "showToast('查看第三方收集清单')"
            })}
            <div class="divider"></div>
            ${makeRowButton({
                icon: 'folder', iconClass: 'orange', title: '开源软件声明',
                onClick: "showToast('查看开源软件声明')"
            })}
        </div>
        <div class="about-footer">
            <a href="https://www.vivo.com.cn/about-vivo/privacy-policy" target="_blank" rel="noopener">《孩子守护用户协议》</a>、
            <a href="https://www.vivo.com.cn/about-vivo/privacy-policy" target="_blank" rel="noopener">《孩子守护隐私政策》</a><br>
            备案号：粤ICP备17035209号-43A<br>
            Copyright © 2020-present 维沃移动通信有限公司
        </div>
    </div>`;
}

function renderFeedbackPage() {
    return `<div class="page-body">
        <div class="form-group">
            <label class="form-label">问题类别 <span class="required">*</span></label>
            <button type="button" class="form-select-row" onclick="showToast('问题类别：孩子守护')">
                <span>孩子守护</span>
                ${chevron()}
            </button>
        </div>
        <div class="form-group">
            <label class="form-label" for="feedbackDescription">问题描述 <span class="required">*</span></label>
            <textarea id="feedbackDescription" class="text-area" maxlength="300" placeholder="请尽量详细描述您的问题（不少于10字）" oninput="updateFeedbackCounter()"></textarea>
            <div class="form-counter"><span id="feedbackCounter">0</span>/300</div>
        </div>
        <div class="form-group">
            <label class="form-label">图片（选填）</label>
            <button type="button" class="feedback-photo" aria-label="添加图片" onclick="chooseFeedbackImage()">${ico('image')}</button>
            <div id="feedbackPhotoPreview"></div>
        </div>
        <div class="form-group">
            <label class="form-label" for="feedbackContact">联系方式 <span class="required">*</span></label>
            <input id="feedbackContact" class="text-input" type="text" placeholder="请留下您的手机号或邮箱，方便我们联系您">
        </div>
        <div class="button-wrap" style="padding-top:22px">
            <button type="button" class="btn btn-primary btn-block" onclick="submitFeedback()">提交</button>
        </div>
    </div>`;
}

function renderSupportMessages() {
    return supportMessages.map(message => `<div class="chat-message ${message.from === 'user' ? 'from-user' : ''}">
        <span class="avatar"><img src="${message.from === 'user' ? esc(state.profile.avatar) : ASSET_PATH + 'icon.png'}" alt=""></span>
        <div class="chat-bubble">${esc(message.text)}</div>
    </div>`).join('');
}

function renderSupportPage() {
    if (!supportMessages.length) {
        supportMessages = [
            { from: 'agent', text: 'Hi，在使用孩子守护的过程中遇到问题，可以随时向小V咨询哦～' }
        ];
    }
    const quickQuestions = ['如何绑定孩子设备？', '定位失败怎么办？', '如何使用时间限额？', '自动更新使用时间是什么？'];
    return `<div class="page-body chat-page">
        <div class="chat-top-card">
            <div class="chat-agent">
                <span class="chat-agent-icon">${ico('headset')}</span>
                <div>
                    <div class="chat-agent-name">Hi，我是智能客服小V</div>
                    <div class="chat-agent-desc">关于孩子守护的问题，都可以问我哦～</div>
                </div>
            </div>
            <div class="chat-quick">
                ${quickQuestions.map(question => `<button type="button" onclick="supportQuickSend('${esc(question)}')">${esc(question)}</button>`).join('')}
            </div>
        </div>
        <div class="chat-thread" id="supportThread">${renderSupportMessages()}</div>
        <form class="chat-composer" onsubmit="sendSupportMessage(event)">
            <input id="supportInput" type="text" placeholder="输入您的问题..." autocomplete="off" aria-label="输入问题">
            <button type="submit" aria-label="发送">${ico('send')}</button>
        </form>
    </div>`;
}

/* =========================================================
   通用操作
   ========================================================= */

function unreadNotificationsCount() {
    return state.notifications.filter(item => item.unread).length;
}

function togglePath(path) {
    const parts = String(path).split('.');
    let target = state;
    for (let index = 0; index < parts.length - 1; index += 1) {
        if (!target[parts[index]]) return;
        target = target[parts[index]];
    }
    const last = parts[parts.length - 1];
    target[last] = !target[last];
    persistState();
    renderApp({ keepScroll: true });
}

function toggleGuardPaused() {
    state.settings.guardPaused = !state.settings.guardPaused;
    persistState();
    renderApp({ keepScroll: true });
    showToast(state.settings.guardPaused ? '已暂停守护' : '已继续守护');
}

function showUsageHint(appId) {
    showToast(`${appName(appId)}：今日使用 ${formatDuration(appTotal(appId))}`);
}

function markAllNotificationsRead() {
    if (!unreadNotificationsCount()) {
        showToast('没有未读通知');
        return;
    }
    state.notifications.forEach(item => { item.unread = false; });
    persistState();
    renderApp({ keepScroll: true });
    showToast('已全部标记为已读');
}

function openNotifyFilter() {
    openSheet({
        title: '通知筛选',
        options: [{ label: '全部通知' }, { label: '未读通知' }],
        onSelect: index => {
            notifyFilter = index === 0 ? 'all' : 'unread';
            renderApp({ keepScroll: true });
        }
    });
}

function openUnbindParentFail() {
    openConfirmDialog({
        title: '解除家长角色失败',
        description: '您是家庭群组的家庭群主，您的家庭群组共2个家庭成员，请将所有家庭成员移出群组后再试。',
        confirmText: '去移出群组',
        cancelText: '取消',
        tone: 'warn',
        onConfirm: () => navigateTo('page-family')
    });
}

function showLogoutDialog() {
    openConfirmDialog({
        title: '提示',
        description: '确认要退出登录吗？',
        confirmText: '确定',
        cancelText: '取消',
        onConfirm: () => showToast('已退出账号')
    });
}

function openMessageSettings() {
    showToast('消息通知已开启');
}

function openScanHelp() {
    openInfoDialog('扫一扫', '请让孩子设备打开“设置 > 健康使用设备 > 孩子守护”，使用孩子账号登录后选择“我是孩子”，再扫描孩子设备上的二维码完成绑定。', '知道了', 'default', 'qr');
}

function openGuardRemoveSheet() {
    openSheet({
        title: '解除守护关系',
        subtitle: `解除后，${state.child.name} 将不再受当前家长的守护。请选择孩子的账号处理方式。`,
        options: [
            { label: '移出并注销', danger: true },
            { label: '移出并转为普通账号' }
        ],
        onSelect: index => {
            showToast(index === 0 ? '已移出并注销守护关系' : '已移出并转为普通账号');
        }
    });
}

function openInviteFamily() {
    openInfoDialog('邀请家人', '请让家人安装并打开“孩子守护”，使用 vivo 账号登录后加入家庭群组。邀请家人可以一起查看孩子的使用情况。', '知道了', 'default', 'people');
}

function openDisbandGroupDialog() {
    openConfirmDialog({
        title: '无法解散群组',
        description: '解散群组前，请先将群组内的孩子移出群组。',
        confirmText: '知道了',
        cancelText: '',
        tone: 'warn'
    });
}

/* =========================================================
   编辑停用时间 / 可用时长
   ========================================================= */

function openStopEditor() {
    if (!state.settings.stop.enabled) return;
    editDraft = {
        mode: 'stop',
        start: state.settings.stop.start,
        end: state.settings.stop.end,
        days: normalizeDays(state.settings.stop.days, true)
    };
    navigateTo('page-stop-edit');
}

function openLimitEditor() {
    if (!state.settings.limitEnabled) return;
    editDraft = {
        mode: 'limit',
        minutes: state.settings.dailyLimit,
        days: normalizeDays(state.settings.limitDays, true)
    };
    navigateTo('page-limit-edit');
}

function cancelEditPage() {
    editDraft = null;
    goBack();
}

function saveStopEdit() {
    const draft = ensureStopDraft();
    if (draft.start === draft.end) {
        showToast('停用开始和结束时间不能相同');
        return;
    }
    state.settings.stop.start = draft.start;
    state.settings.stop.end = draft.end;
    state.settings.stop.days = normalizeDays(draft.days, true);
    persistState();
    editDraft = null;
    goBack();
    showToast('停用时间已更新');
}

function saveLimitEdit() {
    const draft = ensureLimitDraft();
    state.settings.dailyLimit = clampInteger(draft.minutes, 0, 1439, 0);
    state.settings.limitDays = normalizeDays(draft.days, true);
    persistState();
    editDraft = null;
    goBack();
    showToast('可用时长已更新');
}

function openStopTimePicker(which) {
    const draft = ensureStopDraft();
    openTimeOfDayPicker({
        title: which === 'start' ? '停用开始时间' : '停用结束时间',
        value: draft[which],
        onConfirm: value => {
            draft[which] = value;
            renderApp({ keepScroll: true });
        }
    });
}

function toggleStopDraftDay(index) {
    const draft = ensureStopDraft();
    draft.days[index] = !draft.days[index];
    renderApp({ keepScroll: true });
}

function toggleLimitDraftDay(index) {
    const draft = ensureLimitDraft();
    draft.days[index] = !draft.days[index];
    renderApp({ keepScroll: true });
}

function openLimitDurationPicker() {
    const draft = ensureLimitDraft();
    openDurationPicker({
        title: '可用时长',
        minutes: draft.minutes,
        maxMinutes: 1439,
        hint: '可用时长决定孩子每天可以使用设备的总时长，也是自动更新的最高上限。',
        onConfirm: minutes => {
            draft.minutes = minutes;
            renderApp({ keepScroll: true });
        }
    });
}

/* =========================================================
   应用限额 / 始终允许 / 健康守护 / 安装许可
   ========================================================= */

function saveAppLimit(appId, minutes) {
    const existing = state.settings.appLimits.find(item => item.appId === appId);
    if (existing) existing.minutes = minutes;
    else state.settings.appLimits.push({ appId, minutes });
    persistState();
    renderApp({ keepScroll: true });
    showToast(`${appName(appId)} 限额已保存`);
}

function openLimitAppPicker() {
    openAppPicker({
        title: '选择应用',
        subtitle: '选择要设置应用限额的应用',
        apps: TRACKED_APPS.filter(appId => appId !== 'system'),
        selected: [],
        multiple: false,
        onConfirm: selected => {
            const appId = selected[0];
            if (!appId) return;
            const existing = state.settings.appLimits.find(item => item.appId === appId);
            openDurationPicker({
                title: `${appName(appId)}限额`,
                minutes: existing ? existing.minutes : 30,
                maxMinutes: 1439,
                hint: '孩子每天使用该应用超过限额后将被限制使用。',
                onConfirm: minutes => saveAppLimit(appId, minutes)
            });
        }
    });
}

function openLimitActions(index) {
    const limit = state.settings.appLimits[index];
    if (!limit) return;
    openSheet({
        title: appName(limit.appId),
        subtitle: `当前限额：每天 ${formatDuration(limit.minutes)}`,
        options: [
            { label: '修改限额', primary: true },
            { label: '移除限额', danger: true }
        ],
        onSelect: selectedIndex => {
            if (selectedIndex === 0) {
                openDurationPicker({
                    title: `${appName(limit.appId)}限额`,
                    minutes: limit.minutes,
                    maxMinutes: 1439,
                    hint: '孩子每天使用该应用超过限额后将被限制使用。',
                    onConfirm: minutes => saveAppLimit(limit.appId, minutes)
                });
            } else {
                openConfirmDialog({
                    title: '移除应用限额',
                    description: `确认移除“${appName(limit.appId)}”的每日限额吗？`,
                    confirmText: '移除',
                    tone: 'danger',
                    onConfirm: () => {
                        state.settings.appLimits = state.settings.appLimits.filter(item => item.appId !== limit.appId);
                        persistState();
                        renderApp({ keepScroll: true });
                        showToast('已移除应用限额');
                    }
                });
            }
        }
    });
}

function openSelectAllowApps() {
    openAppPicker({
        title: '选择应用',
        subtitle: '选择始终允许的应用',
        apps: TRACKED_APPS.filter(appId => appId !== 'system'),
        selected: state.settings.alwaysAllow.slice(),
        multiple: true,
        allowEmpty: true,
        confirmText: '完成',
        onConfirm: selected => {
            state.settings.alwaysAllow = selected;
            persistState();
            renderApp({ keepScroll: true });
            showToast('始终允许应用已更新');
        }
    });
}

function openAlwaysAllowRemove(appId) {
    openConfirmDialog({
        title: '取消始终允许',
        description: `取消后，“${appName(appId)}”将受到设备限额与应用限额的约束。`,
        confirmText: '取消允许',
        cancelText: '保留',
        tone: 'danger',
        onConfirm: () => {
            state.settings.alwaysAllow = state.settings.alwaysAllow.filter(item => item !== appId);
            persistState();
            renderApp({ keepScroll: true });
            showToast(`已取消始终允许 ${appName(appId)}`);
        }
    });
}

function openContinuousPicker() {
    openDurationPicker({
        title: '连续使用时长',
        minutes: state.settings.continuousUse,
        maxMinutes: 1439,
        onConfirm: minutes => {
            state.settings.continuousUse = minutes;
            persistState();
            renderApp({ keepScroll: true });
            showToast('连续使用时长已更新');
        }
    });
}

function openRestPicker() {
    openDurationPicker({
        title: '单次休息时长',
        minutes: state.settings.restTime,
        maxMinutes: 1439,
        onConfirm: minutes => {
            state.settings.restTime = minutes;
            persistState();
            renderApp({ keepScroll: true });
            showToast('单次休息时长已更新');
        }
    });
}

function openInstallPermission(kind) {
    const title = kind === 'install' ? '安装应用' : '卸载应用';
    openSheet({
        title,
        options: [
            { label: '允许' },
            { label: '不允许', danger: true }
        ],
        onSelect: index => {
            if (kind === 'install') state.settings.install.install = index === 0;
            else state.settings.install.uninstall = index === 0;
            persistState();
            renderApp({ keepScroll: true });
            showToast(`${title}已设置为${index === 0 ? '允许' : '不允许'}`);
        }
    });
}

/* =========================================================
   资料 / 家庭成员
   ========================================================= */

function openNicknameEditor() {
    openInputDialog({
        title: '修改昵称',
        value: state.profile.name,
        placeholder: '请输入昵称',
        maxLength: 12,
        confirmText: '保存',
        onConfirm: value => {
            state.profile.name = value;
            persistState();
            renderApp({ keepScroll: true });
            showToast('昵称已更新');
        }
    });
}

function openAvatarSheet() {
    openSheet({
        title: '更换头像',
        options: [
            { label: '拍照' },
            { label: '从手机相册选择' }
        ],
        onSelect: index => chooseAvatarSource(index === 0 ? 'camera' : 'gallery')
    });
}

function chooseAvatarSource(source) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    if (source === 'camera') input.setAttribute('capture', 'user');
    input.onchange = () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            showToast('请选择图片文件');
            return;
        }
        if (file.size > 3 * 1024 * 1024) {
            showToast('图片不能超过 3MB');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            state.profile.avatar = String(reader.result || '');
            persistState();
            renderApp({ keepScroll: true });
            showToast('头像已更新');
        };
        reader.readAsDataURL(file);
    };
    input.click();
}

function openRemarkEditor() {
    openInputDialog({
        title: '修改备注名',
        description: '备注名仅在家长端显示，方便识别孩子。',
        value: state.child.note || '',
        placeholder: '请输入备注名',
        maxLength: 12,
        confirmText: '保存',
        onConfirm: value => {
            state.child.note = value;
            persistState();
            renderApp({ keepScroll: true });
            showToast('备注名已更新');
        }
    });
}

function openRoleSheet() {
    openSheet({
        title: '设置家庭成员角色',
        options: [{ label: '家长' }, { label: '孩子' }],
        onSelect: index => {
            state.child.role = index === 0 ? '家长' : '孩子';
            persistState();
            renderApp({ keepScroll: true });
            showToast('成员角色已更新');
        }
    });
}

function openGenderSheet() {
    openSheet({
        title: '选择孩子性别',
        options: [{ label: '女孩' }, { label: '男孩' }],
        onSelect: index => {
            state.child.gender = index === 0 ? '女' : '男';
            persistState();
            renderApp({ keepScroll: true });
            showToast('性别已更新');
        }
    });
}

function pickChildBirthdate() {
    openDatePicker({
        title: '选择出生日期',
        value: state.child.birthdate,
        onConfirm: value => {
            state.child.birthdate = value;
            persistState();
            renderApp({ keepScroll: true });
            showToast('出生日期已更新');
        }
    });
}

function openRemoveMemberSheet() {
    openSheet({
        title: '移出群组',
        subtitle: '移出后，孩子账号将不再属于当前家庭群组。',
        options: [
            { label: '移出并注销', danger: true },
            { label: '移出并转为普通账号' }
        ],
        onSelect: index => showToast(index === 0 ? '已移出并注销' : '已移出并转为普通账号')
    });
}

/* =========================================================
   安全中心 / 账号页面
   ========================================================= */

function openPasswordInfo() {
    openInfoDialog('修改密码', '修改密码需要前往 vivo 账号安全中心完成验证。', '知道了', 'default', 'info');
}

function openEmailInfo() {
    openInfoDialog('提示', '新设备登录24小时后可设置安全邮箱。', '知道了', 'warn', 'warning');
}

function openQuestionInfo() {
    openInfoDialog('提示', '新设备登录24小时后可设置密保问题。', '知道了', 'warn', 'warning');
}

function startAppeal() {
    openInfoDialog('账号申诉', '申诉入口需要在 vivo 账号安全中心完成身份验证。当前界面用于展示账号申诉流程。', '知道了', 'default', 'shield');
}

function startFreeze() {
    openConfirmDialog({
        title: '确认冻结账号？',
        description: '冻结后需要验证身份才能解冻。',
        confirmText: '冻结',
        cancelText: '取消',
        tone: 'danger',
        onConfirm: () => showToast('账号已冻结')
    });
}

function confirmCancelAccount() {
    openConfirmDialog({
        title: '确认注销账号？',
        description: '注销后账号下的数据将被清除或匿名化处理，且无法恢复。',
        confirmText: '确认注销',
        cancelText: '取消',
        tone: 'danger',
        onConfirm: () => showToast('账号注销申请已提交')
    });
}

function openHotlineInfo() {
    openInfoDialog('客服热线', '孩子守护客服热线：95033。', '知道了', 'default', 'headset');
}

function openHelpArticle(index) {
    const article = HELP_ARTICLES[index];
    if (!article) return;
    openOverlay(`<div class="overlay-sheet">
        ${sheetHeader(article.title, '', '关闭')}
        <div class="overlay-content">
            <div class="help-article">${article.content}</div>
        </div>
        <div class="overlay-footer">
            <button type="button" class="btn btn-outline" onclick="closeOverlay()">关闭</button>
        </div>
    </div>`);
}

/* =========================================================
   问题反馈 / 在线客服
   ========================================================= */

let feedbackPhotoData = '';

function updateFeedbackCounter() {
    const field = document.getElementById('feedbackDescription');
    const counter = document.getElementById('feedbackCounter');
    if (field && counter) counter.textContent = String(field.value.length);
}

function chooseFeedbackImage() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            showToast('请选择图片文件');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            feedbackPhotoData = String(reader.result || '');
            const preview = document.getElementById('feedbackPhotoPreview');
            if (preview) {
                preview.innerHTML = `<div style="margin-top:10px;display:flex;align-items:center;gap:9px"><img src="${esc(feedbackPhotoData)}" alt="反馈图片预览" style="width:62px;height:62px;object-fit:cover;border-radius:14px;border:1px solid var(--line-strong)"><button type="button" class="btn btn-ghost btn-sm" onclick="removeFeedbackImage()">移除图片</button></div>`;
            }
            showToast('图片已选择');
        };
        reader.readAsDataURL(file);
    };
    input.click();
}

function removeFeedbackImage() {
    feedbackPhotoData = '';
    const preview = document.getElementById('feedbackPhotoPreview');
    if (preview) preview.innerHTML = '';
}

function submitFeedback() {
    const description = document.getElementById('feedbackDescription');
    const contact = document.getElementById('feedbackContact');
    const descriptionValue = description ? description.value.trim() : '';
    const contactValue = contact ? contact.value.trim() : '';
    if (descriptionValue.length < 10) {
        showToast('问题描述不少于10个字');
        if (description) description.focus();
        return;
    }
    if (!contactValue) {
        showToast('请留下联系方式');
        if (contact) contact.focus();
        return;
    }
    feedbackPhotoData = '';
    renderApp({ keepScroll: true });
    showToast('提交成功，感谢您的反馈！');
}

function supportReplyFor(question) {
    if (question.includes('绑定')) {
        return '请让孩子设备打开“设置 > 健康使用设备 > 孩子守护”，使用孩子账号登录后选择“我是孩子”，家长端点击扫一扫扫描二维码即可绑定。';
    }
    if (question.includes('定位')) {
        return '定位失败通常是因为孩子设备网络异常或未开启定位权限。请确认孩子设备已联网并允许孩子守护使用位置信息，稍后再次查看。';
    }
    if (question.includes('自动更新')) {
        return '自动更新只在设置好的可用时段内随机增加使用时长，最高不会超过每日可用时长。手动调整权限最高，手动保存后自动更新不会覆盖手动结果。';
    }
    if (question.includes('限额') || question.includes('时间')) {
        return '你可以在“守护 > 设备限额 / 应用限额”中设置限制，也可以在“我的 > 设置 > 高级选项 > 手动调整使用时间”中按应用与阶段手动修改今日使用时长。';
    }
    return '收到你的问题啦。可以尝试在“我的 > 使用帮助”中查看对应说明，或者直接告诉我更具体的现象。';
}

function refreshSupportThread() {
    const thread = document.getElementById('supportThread');
    if (!thread) return;
    thread.innerHTML = renderSupportMessages();
    const content = document.getElementById('appContent');
    if (content) content.scrollTop = content.scrollHeight;
}

function sendSupportText(text) {
    const value = String(text || '').trim();
    if (!value) return;
    supportMessages.push({ from: 'user', text: value });
    refreshSupportThread();
    setTimeout(() => {
        supportMessages.push({ from: 'agent', text: supportReplyFor(value) });
        refreshSupportThread();
    }, 650);
}

function sendSupportMessage(event) {
    if (event) event.preventDefault();
    const input = document.getElementById('supportInput');
    if (!input) return;
    const value = input.value.trim();
    if (!value) return;
    input.value = '';
    sendSupportText(value);
}

function supportQuickSend(question) {
    sendSupportText(question);
}

/* =========================================================
   手动调整使用时间
   ========================================================= */

function openManualUsage() {
    manualDraft = clone(state.usage.apps);
    manualAppId = 'bilibili';
    manualPhaseId = getCurrentPhaseId();
    navigateTo('page-manual-usage');
}

function updateManualLive() {
    if (!manualDraft) return;
    const draft = manualDraft;
    const total = totalUsage(draft);
    const limit = getDailyLimitForDate();
    const remaining = limit == null ? null : limit - total;
    const current = Number(draft[manualAppId]?.[manualPhaseId]) || 0;

    const totalElement = document.getElementById('manualDraftTotal');
    if (totalElement) totalElement.textContent = String(total);
    const summaryTotal = document.getElementById('manualSummaryTotal');
    if (summaryTotal) summaryTotal.textContent = String(total);
    const cellCurrent = document.getElementById('manualCellCurrent');
    if (cellCurrent) cellCurrent.textContent = String(current);
    const appInline = document.getElementById('manualAppInlineTotal');
    if (appInline) appInline.textContent = String(appTotal(manualAppId, draft));
    const remainingElement = document.getElementById('manualDraftRemaining');
    if (remainingElement) {
        remainingElement.textContent = limit == null
            ? '自动更新按设置的时间段运行'
            : (remaining >= 0 ? `剩余 ${formatDuration(remaining)}` : `超出 ${formatDuration(Math.abs(remaining))}`);
    }
    const progress = document.getElementById('manualProgressFill');
    if (progress) {
        const width = limit != null && limit > 0 ? Math.min(100, Math.round((total / limit) * 100)) : (total > 0 ? 100 : 0);
        progress.style.width = `${width}%`;
    }
    document.querySelectorAll('[data-manual-app-total]').forEach(element => {
        const appId = element.dataset.manualAppTotal;
        const appValue = appTotal(appId, draft);
        element.textContent = formatDuration(appValue);
        element.classList.toggle('zero', appValue === 0);
    });
    document.querySelectorAll('.manual-editor .quick-chip').forEach(button => {
        const value = Number.parseInt(button.textContent, 10);
        button.classList.toggle('active', value === current);
    });
}

function setManualApp(appId) {
    if (!APP_CATALOG[appId]) return;
    manualAppId = appId;
    renderApp({ keepScroll: true });
}

function setManualPhase(phaseId) {
    if (!PHASE_MAP[phaseId]) return;
    manualPhaseId = phaseId;
    renderApp({ keepScroll: true });
}

function selectManualApp(appId) {
    if (!APP_CATALOG[appId]) return;
    manualAppId = appId;
    renderApp({ keepScroll: true });
}

function manualStepValue(delta) {
    if (!manualDraft) return;
    const current = Number(manualDraft[manualAppId]?.[manualPhaseId]) || 0;
    manualDraft[manualAppId][manualPhaseId] = Math.min(1440, Math.max(0, current + delta));
    renderApp({ keepScroll: true });
}

function manualQuickSet(value) {
    if (!manualDraft) return;
    manualDraft[manualAppId][manualPhaseId] = clampInteger(value, 0, 1440, 0);
    renderApp({ keepScroll: true });
}

function manualClearCell() {
    if (!manualDraft) return;
    manualDraft[manualAppId][manualPhaseId] = 0;
    renderApp({ keepScroll: true });
}

function manualNumberInput(raw) {
    if (!manualDraft) return;
    const value = Math.min(1440, Math.max(0, Number.parseInt(raw, 10) || 0));
    manualDraft[manualAppId][manualPhaseId] = value;
    updateManualLive();
}

function manualNumberBlur(input) {
    if (!manualDraft) return;
    const value = Math.min(1440, Math.max(0, Number.parseInt(input.value, 10) || 0));
    manualDraft[manualAppId][manualPhaseId] = value;
    if (String(value) !== input.value) input.value = String(value);
    updateManualLive();
}

function manualResetDraft() {
    manualDraft = clone(state.usage.apps);
    normalizeManualDraft();
    renderApp({ keepScroll: true });
    showToast('已放弃未保存的修改');
}

function manualDiffSummary() {
    const previous = state.usage.apps;
    const changes = [];
    TRACKED_APPS.forEach(appId => {
        PHASES.forEach(phase => {
            const from = Number(previous[appId]?.[phase.id]) || 0;
            const to = Number(manualDraft[appId]?.[phase.id]) || 0;
            if (from !== to) {
                changes.push(`${appName(appId)}${phase.label} ${from}→${to}分钟`);
            }
        });
    });
    if (!changes.length) return '保存手动调整（数值未变化）';
    return `手动调整：${changes.slice(0, 3).join('、')}${changes.length > 3 ? ` 等${changes.length}处` : ''}`;
}

function commitManualSave(overLimit) {
    if (!manualDraft) return;
    const summary = manualDiffSummary();
    const total = totalUsage(manualDraft);
    state.usage.apps = normalizeUsageApps(manualDraft);
    state.usage.manualOverride = true;
    state.usage.manualUpdatedAt = nowStamp();
    state.child.syncTime = nowStamp();
    state.usage.manualRecords.unshift({
        at: nowStamp(),
        text: summary
    });
    state.usage.manualRecords = state.usage.manualRecords.slice(0, 12);
    persistState();
    manualDraft = clone(state.usage.apps);
    renderApp({ keepScroll: true });
    showToast(overLimit ? `已保存并同步到全部页面，当前已超过每日可用时长` : '已保存并同步到全部页面');
}

function saveManualUsage() {
    if (!manualDraft) return;
    normalizeManualDraft();
    const summary = manualDiffSummary();
    const noChange = summary === '保存手动调整（数值未变化）';
    if (noChange && !state.usage.manualOverride) {
        showToast('没有需要保存的修改');
        return;
    }
    const total = totalUsage(manualDraft);
    const limit = getDailyLimitForDate();
    if (limit != null && total > limit) {
        openConfirmDialog({
            title: '已超过每日可用时长',
            description: `当前手动合计 ${formatDuration(total)}，超过每日可用时长 ${formatDuration(limit)}。手动调整权限最高，是否仍然保存并覆盖自动更新数据？`,
            confirmText: '仍然保存',
            cancelText: '继续调整',
            tone: 'warn',
            onConfirm: () => commitManualSave(true)
        });
        return;
    }
    commitManualSave(false);
}

function toggleAutoUpdate() {
    state.settings.autoUpdate = !state.settings.autoUpdate;
    persistState();
    renderApp({ keepScroll: true });
    if (state.settings.autoUpdate && state.usage.manualOverride) {
        showToast('已开启自动更新；手动调整优先，自动更新不会覆盖当前数据');
    } else {
        showToast(state.settings.autoUpdate ? '自动更新使用时间已开启' : '自动更新使用时间已关闭');
    }
}

function restoreAutoUpdate() {
    openConfirmDialog({
        title: '恢复自动更新',
        description: '将保留当前手动数据作为起点，之后在可用时段内按时间规则随机增加。',
        confirmText: '恢复自动更新',
        cancelText: '取消',
        icon: 'refresh',
        onConfirm: () => {
            state.settings.autoUpdate = true;
            state.usage.manualOverride = false;
            persistState();
            renderApp({ keepScroll: true });
            showToast('自动更新已恢复');
        }
    });
}

/* =========================================================
   页面渲染表、定时任务与启动
   ========================================================= */

const PAGE_RENDERERS = {
    'page-home': renderHomePage,
    'page-guard': renderGuardPage,
    'page-notify': renderNotifyPage,
    'page-profile': renderProfilePage,
    'page-child': renderChildPage,
    'page-guard-active': renderGuardActivePage,
    'page-device-limit': renderDeviceLimitPage,
    'page-stop-edit': renderStopEditPage,
    'page-limit-edit': renderLimitEditPage,
    'page-app-limit': renderAppLimitPage,
    'page-always-allow': renderAlwaysAllowPage,
    'page-health-guard': renderHealthGuardPage,
    'page-install-permission': renderInstallPermissionPage,
    'page-profile-edit': renderEditProfilePage,
    'page-settings': renderSettingsPage,
    'page-advanced': renderAdvancedPage,
    'page-manual-usage': renderManualUsagePage,
    'page-family': renderFamilyPage,
    'page-member-parent': renderMemberParentPage,
    'page-member-child': renderMemberChildPage,
    'page-security': renderSecurityPage,
    'page-appeal': renderAppealPage,
    'page-freeze': renderFreezePage,
    'page-cancel-account': renderCancelAccountPage,
    'page-help': renderHelpPage,
    'page-about': renderAboutPage,
    'page-feedback': renderFeedbackPage,
    'page-support': renderSupportPage
};

function autoUpdateTick(force = false) {
    if (!state) return;
    if (!force) {
        if (document.hidden) return;
        if (isOverlayBusy()) return;
        if (['page-manual-usage', 'page-feedback', 'page-support', 'page-stop-edit', 'page-limit-edit'].includes(currentPageId)) return;
        const active = document.activeElement;
        if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return;
    }

    const now = new Date();
    const status = getAutoStatus(now);
    if (!status.canUpdate) return;

    const limit = getDailyLimitForDate(now);
    const total = totalUsage();
    const room = limit != null ? limit - total : 1440 - total;
    if (room <= 0) return;

    let candidates = TRACKED_APPS.filter(appId => appId !== 'system' && appTotal(appId) > 0);
    if (!candidates.length) {
        candidates = TRACKED_APPS.filter(appId => appId !== 'system');
    }
    const appId = candidates[Math.floor(Math.random() * candidates.length)];
    const phaseId = getCurrentPhaseId(now);
    const increment = Math.min(room, 1 + Math.floor(Math.random() * 3));

    state.usage.apps[appId][phaseId] = (Number(state.usage.apps[appId][phaseId]) || 0) + increment;
    state.usage.lastAutoUpdate = nowStamp(now);
    state.child.syncTime = nowStamp(now);
    persistState();

    if (!force) {
        const active = document.activeElement;
        const editing = active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName);
        if (!isOverlayBusy() && !editing) {
            renderApp({ keepScroll: true });
        }
    }
}

function handleClockTick() {
    if (!state) return;
    const wasDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const dayChanged = ensureCurrentDay();
    applyTheme();
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (dayChanged) {
        manualDraft = null;
        if (isOverlayBusy()) closeOverlay();
        renderApp({ keepScroll: true });
        return;
    }

    if (state.settings.themeMode === 'time' && wasDark !== isDark && !isOverlayBusy()) {
        renderApp({ keepScroll: true });
    }
}

function initApp() {
    state = loadState();
    progressInitialDay();
    applyTheme();

    const overlay = overlayElement();
    overlay.addEventListener('click', event => {
        if (event.target === overlay) closeOverlay();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && overlayIsOpen) closeOverlay();
    });

    switchTab('home');
    persistState();

    if (autoTimer) clearInterval(autoTimer);
    if (clockTimer) clearInterval(clockTimer);
    autoTimer = setInterval(() => autoUpdateTick(false), 20000);
    clockTimer = setInterval(handleClockTick, 30000);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') applyTheme();
    });
}

function progressInitialDay() {
    if (state.usage.date !== todayKey()) {
        state.usage = createDailyUsage();
    }
}

initApp();








