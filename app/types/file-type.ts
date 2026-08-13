export type FileType = {
  file_name: string;
  file_ext: string;
  file_size: number;
  file_key: string;
  file_url: string;
  file_status?: FileStatusEnum;
  mas_contract_attachment_uid?: string;
};

export enum FileStatusEnum {
  IN_PROGRESS = "in_progress",
  UPLOADED = "uploaded",
  FAILED = "failed",
}
