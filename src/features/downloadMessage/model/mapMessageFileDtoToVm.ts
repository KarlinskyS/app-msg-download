import type { MessageFileResponseDto, MessageFileVm } from './types';

export const mapMessageFileDtoToVm = (dto: MessageFileResponseDto): MessageFileVm => ({
  fileName: dto.fileName,
  content: dto.content,
});
