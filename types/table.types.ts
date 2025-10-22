export interface BaseColumnConfig<T> {
  key: keyof T;
  label: string;
  width?: number;
  sortable?: boolean;
  renderCell?: (item: T, key: keyof T) => React.ReactNode;
}

export interface BaseTableProps<T> {
  columns: BaseColumnConfig<T>[];
  data: T[];
  isLoading?: boolean;
  isNotFound? : boolean;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  totalCount?: number;
  visibleCount?: number;
  onRefresh?: () => void;
  onAdd?: () => void;
  addButtonText?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  onRowAction?: (item: T) => void;
  selectionMode?: "single" | "multiple" | "none";
  isFetching? : boolean;
  notFoundMessage? : string;
}