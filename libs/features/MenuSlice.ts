import { MenuItem, MenuState } from "@/types/menu.types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const menuItems: MenuItem[] = [
  {
    key: "dashboard",
    text: "Dashboard",
    icon: "LayoutDashboard",
    type: "item",
    path: "/dashboard/:role",
    isDynamic: true,
    roles: [1, 2, 3],
  },
  {
    key: "user-management",
    text: "User Management",
    icon: "Users",
    type: "section",
    roles: [1],
    children: [
      {
        key: "users-list",
        text: "Daftar User",
        icon: "UserCircle",
        type: "item",
        path: "/users/list",
        roles: [1],
      },
      {
        key: "users-roles",
        text: "Role & Permission",
        icon: "Shield",
        type: "item",
        path: "/users/roles",
        roles: [1],
      },
    ],
  },
  {
    key: "master-akademik",
    text: "Master Akademik",
    icon: "School",
    type: "section",
    roles: [1, 2],
    children: [
      {
        key: "products-list",
        text: "Daftar Produk",
        icon: "PackageOpen",
        type: "item",
        path: "/products/list",
        roles: [1, 2],
      },
      {
        key: "products-category",
        text: "Kategori",
        icon: "Tags",
        type: "item",
        path: "/products/category",
        roles: [1, 2],
      },
      {
        key: "announcement-teacher",
        text: "Pengumuman Siswa",
        icon: "BellRing",
        type: "item",
        path: "/dashboard/guru/pengumuman",
        roles: [1, 2],
      },
    ],
  },
  {
    key: "master-data-konten",
    text: "Master Data & Konten",
    icon: "FolderOpen",
    type: "section",
    roles: [1, 2],
    children: [
      {
        key: "data-siswa",
        text: "Data Siswa",
        icon: "UsersRound",
        type: "item",
        path: "/dashboard/kelas-siswa",
        roles: [1, 2, 3],
      },
      {
        key: "data-konten-berita",
        text: "Data Berita",
        icon: "Globe",
        type: "item",
        path: "/dashboard/konten/saya",
        roles: [1, 2],
      },
    ],
  },
  {
    key: "analytics",
    text: "Analytics",
    icon: "BarChart3",
    type: "item",
    path: "/analytics",
    roles: [1, 2],
  },
  {
    key: "settings",
    text: "Pengaturan",
    icon: "Settings",
    type: "item",
    path: "/settings",
    roles: [1, 2, 3],
  },
];

const initialState: MenuState = {
  menus: menuItems,
  activeMenu: "dashboard",
  expandedSections: {},
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setActiveMenu: (state, action: PayloadAction<string>) => {
      state.activeMenu = action.payload;
    },
    toggleSection: (state, action: PayloadAction<string>) => {
      const sectionKey = action.payload;
      state.expandedSections[sectionKey] = !state.expandedSections[sectionKey];
    },
    expandSection: (state, action: PayloadAction<string>) => {
      state.expandedSections[action.payload] = true;
    },
    collapseSection: (state, action: PayloadAction<string>) => {
      state.expandedSections[action.payload] = false;
    },
    collapseAllSections: (state) => {
      state.expandedSections = {};
    },
  },
});

export const {
  setActiveMenu,
  toggleSection,
  expandSection,
  collapseSection,
  collapseAllSections,
} = menuSlice.actions;

export default menuSlice.reducer;
