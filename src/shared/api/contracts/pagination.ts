export interface PaginationRequestDto {
  page: number;
  pageSize: number;
}

export interface PaginationMetaDto {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedResponseDto<TItem> {
  items: TItem[];
  meta: PaginationMetaDto;
}
