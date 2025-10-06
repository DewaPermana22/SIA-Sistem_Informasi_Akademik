export interface MenuItem {
  key: string;
  text: string;
  icon: string;
  type: "item" | "section" | null;
  path?: string;
  isDynamic?: boolean;
  roles: number[];
  children?: MenuItem[];
}

export interface MenuState {
  menus: MenuItem[];
  activeMenu: string;
  expandedSections: Record<string, boolean>;
}

export interface AuthState {
  user: {
    name: string;
    email: string;
  } | null;
  role: string | null;
  isAuthenticated: boolean;
  token: string | null;
}

export interface RootState {
  auth: AuthState;
  menu: MenuState;
}
