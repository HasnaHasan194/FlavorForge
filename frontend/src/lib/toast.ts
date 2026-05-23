import { toast } from 'sonner';

const baseStyle = {
  background: '#fffcf7',
  border: '1px solid #e8dfd4',
  color: '#3d3229',
};

export function showSuccess(message: string) {
  toast.success(message, { style: baseStyle });
}

export function showError(message: string) {
  toast.error(message, { style: baseStyle });
}

export function showInfo(message: string) {
  toast.info(message, { style: baseStyle });
}
