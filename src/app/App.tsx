import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div className="size-full flex items-center justify-center bg-[#F5F7FA]">
      <RouterProvider router={router} />
    </div>
  );
}
