import type { MockRequestResponseDto } from '@shared/api';
import type { MockRequestResponseVm } from './types';
import type { DtoMapper } from '@shared/lib';

export const mapMockRequestResponseDtoToVm: DtoMapper<MockRequestResponseDto, MockRequestResponseVm> = (dto) => ({
  status: dto.status,
});
