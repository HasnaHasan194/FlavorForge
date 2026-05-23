import { Toaster } from 'sonner';

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      closeButton
      richColors
      toastOptions={{
        style: {
          background: '#fffcf7',
          border: '1px solid #e8dfd4',
          color: '#3d3229',
        },
      }}
    />
  );
}
